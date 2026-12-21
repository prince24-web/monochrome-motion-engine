/**
 * Native Gemini TTS integration for the Kinetic studio kit.
 * Uses GEMINI_API_KEY (and GEMINI_API_KEY_BACKUP on 429) from .env with zero extra dependencies.
 */
import type { Alignment } from "@/lib/elevenlabs";

const MODEL = "gemini-2.5-flash-preview-tts";

export const DEFAULT_DOC_PROMPT = [
  "Read the following tech business documentary narration in a crisp, intelligent, engaging YouTube video-essay style.",
  "Sound confident, natural, and conversational—like a sharp tech storyteller explaining a fascinating company breakdown.",
  "Keep steady, clear pacing with subtle emphasis on key numbers, company names, and turning points. Never robotic or overly theatrical.",
  "Read ONLY the text below with no extra words or commentary.",
].join("\n");

export function pcmToWav(pcm: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function getApiKeys(): string[] {
  const ordered = [
    process.env.GEMINI_API_KEY,
    process.env.GEMINI_API_KEY_BACKUP,
    process.env.GEMINI_API_KEY_SECOND_BACKUP,
    ...Object.entries(process.env)
      .filter(([k]) => k.startsWith("GEMINI_API_KEY_"))
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, v]) => v),
  ]
    .map((k) => k?.trim())
    .filter((k): k is string => Boolean(k));
  const keys = [...new Set(ordered)];
  if (!keys.length) throw new Error("GEMINI_API_KEY is not set in .env or environment.");
  return keys;
}

/** Synthesize a narration beat with Gemini TTS and return a WAV buffer + duration in seconds. */
export async function speakWithGemini(
  voiceName: string,
  text: string,
  stylePrompt?: string,
): Promise<{ wav: Buffer; duration: number }> {
  const keys = getApiKeys();
  const prompt = `${stylePrompt?.trim() || DEFAULT_DOC_PROMPT}\n\n${text}`;
  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  let lastErr: unknown;
  for (let k = 0; k < keys.length; k++) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(keys[k])}`;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          signal: AbortSignal.timeout(120_000),
        });
        if (!res.ok) {
          const errText = await res.text();
          if (res.status === 429 || errText.includes("RESOURCE_EXHAUSTED")) {
            lastErr = new Error(`Gemini TTS quota (429) on key #${k + 1}: ${errText.slice(0, 200)}`);
            break; // rotate to backup key
          }
          throw new Error(`Gemini TTS HTTP ${res.status}: ${errText.slice(0, 240)}`);
        }
        const json = (await res.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }> };
          }>;
        };
        const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
        if (!part?.inlineData?.data) throw new Error("No audio data returned by Gemini TTS.");

        const mime = part.inlineData.mimeType ?? "audio/L16;rate=24000";
        const raw = Buffer.from(part.inlineData.data, "base64");
        const rateMatch = mime.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        const isWav = raw.subarray(0, 4).toString("ascii") === "RIFF";
        const pcm = isWav ? raw.subarray(44) : raw;
        const wav = isWav ? raw : pcmToWav(pcm, sampleRate, 1, 16);
        const duration = pcm.length / (sampleRate * 2);
        return { wav, duration };
      } catch (err) {
        lastErr = err;
        if (attempt === 1) await new Promise((r) => setTimeout(r, 2500));
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr ?? "Gemini TTS failed"));
}

/**
 * Build character-level alignment weighted by punctuation pauses so Kinetic's word-timed
 * animations land cleanly across Gemini TTS audio.
 */
export function buildWeightedAlignment(spoken: string, duration: number): Alignment {
  const chars = [...spoken];
  const weights = chars.map((ch) => {
    if (/[.!?…]/.test(ch)) return 4.2;
    if (/[,;:\u2014\u2013]/.test(ch)) return 2.2;
    if (/\s/.test(ch)) return 0.7;
    return 1.0;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  // Leave a tiny lead/tail margin for natural breath
  const lead = Math.min(0.06, duration * 0.02);
  const active = Math.max(0.1, duration - lead * 2);
  const starts: number[] = [];
  const ends: number[] = [];
  let acc = 0;
  for (let i = 0; i < chars.length; i++) {
    const s = lead + (acc / totalWeight) * active;
    acc += weights[i];
    const e = lead + (acc / totalWeight) * active;
    starts.push(s);
    ends.push(e);
  }
  return {
    characters: chars,
    character_start_times_seconds: starts,
    character_end_times_seconds: ends,
  };
}
