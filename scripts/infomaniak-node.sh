#!/bin/sh
set -eu

mode=${1:-}
case "$mode" in
  build|start) ;;
  *) printf 'Usage: %s build|start\n' "$0" >&2; exit 2 ;;
esac

cd "$(dirname "$0")/.."
version=$(cat .nvmrc)
runtime="$PWD/.infomaniak/node-v$version"

if [ "$(node --version)" != "v$version" ]; then
  if [ "$mode" = build ] && [ ! -x "$runtime/bin/node" ]; then
    case "$(uname -s):$(uname -m):$version" in
      Linux:x86_64:24.24.0)
        platform=linux-x64
        checksum=dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937
        ;;
      Linux:aarch64:24.24.0)
        platform=linux-arm64
        checksum=b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8
        ;;
      *) printf 'No Node.js %s checksum for this platform.\n' "$version" >&2; exit 1 ;;
    esac

    mkdir -p .infomaniak
    staging=$(mktemp -d "$PWD/.infomaniak/install.XXXXXX")
    trap 'rm -rf "$staging"' 0
    archive="node-v$version-$platform.tar.gz"
    curl -fsSL --retry 2 --max-time 120 -o "$staging/$archive" "https://nodejs.org/dist/v$version/$archive"
    (cd "$staging" && printf '%s  %s\n' "$checksum" "$archive" | sha256sum -c -)
    mkdir "$staging/runtime"
    tar -xzf "$staging/$archive" --strip-components=1 -C "$staging/runtime"
    test "$("$staging/runtime/bin/node" --version)" = "v$version"
    mv "$staging/runtime" "$runtime"
  fi

  export PATH="$runtime/bin:$PATH"
fi

actual_version=$(node --version)
if [ "$actual_version" != "v$version" ]; then
  printf 'Expected Node.js v%s, found %s. Run the build command before starting.\n' "$version" "$actual_version" >&2
  exit 1
fi

printf 'Node.js %s, Git %s\n' "$actual_version" "$(git rev-parse --short HEAD)"
case "$mode" in
  build)
    HUSKY=0 npm ci --include=dev --no-audit --no-fund
    exec npm run build:infomaniak
    ;;
  start)
    export DEPLOY_TARGET=infomaniak
    exec node node_modules/next/dist/bin/next start
    ;;
esac
