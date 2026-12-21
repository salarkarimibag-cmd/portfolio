// PreToolUse hook: stops Claude from editing or publishing the private résumé
// files (they hold phone numbers). Exit code 2 blocks the tool call and shows
// the message on stderr to Claude.
const PRIVATE = [/(^|[\\/])resume-private([\\/]|$)/i, /resume\.private\.json$/i];

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const toolInput = input.tool_input ?? {};
const paths = [toolInput.file_path, toolInput.notebook_path, toolInput.path];
if (Array.isArray(toolInput.files)) {
  for (const f of toolInput.files) paths.push(f?.path, f?.as);
}

const hit = paths.find((p) => typeof p === "string" && PRIVATE.some((re) => re.test(p)));
if (hit) {
  console.error(
    `Blocked: ${hit} is a private résumé file with phone numbers. Do not edit or publish it; ask the user to change it themselves.`,
  );
  process.exit(2);
}
process.exit(0);
