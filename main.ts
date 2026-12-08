import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Growth mechanism:
 * 1. Check-ins -> Mint: Three daily check-ins within a week unlock that week's
 *    AgentQuest badge to mint, giving solo users a clear, achievable goal.
 * 2. Mint -> Check-ins: Completing a mint grants one gifted check-in credit
 *    toward next week's badge for a friend's profile.
 * 3. Head-start loop: Receiving 1/3 progress creates an endowed head start that
 *    motivates the friend to complete two check-ins and mint next, repeating
 *    the cycle across existing profiles, badges, and daily check-ins.
 */
export const AGENTQUEST_GROWTH_SENTENCE: string =
  "Let three daily check-ins in a week unlock that week's AgentQuest badge, and let each mint gift a friend's profile one check-in toward next week's badge, so the friend needs only two more to mint and gift the next one.";

const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILENAME = "entry.txt";
const MAX_LENGTH = 240;

function resolveOutputDir(
  argv: string[],
  env: Record<string, string | undefined>,
): string {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--output") {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        throw new Error("Missing directory value after --output");
      }
      return next;
    }
    if (arg.startsWith("--output=")) {
      const value = arg.slice("--output=".length);
      if (!value) {
        throw new Error("Missing directory value in --output=<dir>");
      }
      return value;
    }
  }

  const envDir = env.MAKEFUN_OUTPUT_DIR?.trim();
  if (envDir) {
    return envDir;
  }

  return DEFAULT_OUTPUT_DIR;
}

function validateSentence(sentence: string): void {
  const trimmed = sentence.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry sentence must not be empty or whitespace-only.");
  }
  if (sentence.length > MAX_LENGTH) {
    throw new Error(
      `Entry sentence exceeds ${MAX_LENGTH} characters (got ${sentence.length}).`,
    );
  }
}

function main(): void {
  validateSentence(AGENTQUEST_GROWTH_SENTENCE);

  const outputDir = resolveOutputDir(process.argv.slice(2), process.env);
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, OUTPUT_FILENAME);
  writeFileSync(outputPath, `${AGENTQUEST_GROWTH_SENTENCE}\n`, {
    encoding: "utf8",
  });
}

main();
