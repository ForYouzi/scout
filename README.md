<p align="center">
  <img width="128" src="crates-tauri/yaak-app-client/icons/scout.png" alt="Scout icon">
</p>

<h1 align="center">Scout</h1>

<p align="center">
  <b>A fast, offline-first desktop API client.</b><br>
  REST, GraphQL, gRPC, WebSocket, and Server-Sent Events in one native app.
</p>

<p align="center">
  <a href="https://github.com/ForYouzi/scout/releases/latest"><img src="https://img.shields.io/github/v/release/ForYouzi/scout?label=download&color=3fb68b" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-555" alt="macOS, Windows, and Linux">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/hero-dark.webp">
    <img src=".github/images/hero-light.webp" alt="Scout showing a request with query parameters next to its JSON response">
  </picture>
</p>

- **Works offline.** No account needed. Your workspaces stay on your machine.
- **Native and light.** Built with Tauri, Rust, and React.
- **Open source.** A community build of [Yaak](https://github.com/mountain-loop/yaak), without its auto-updater and license check.

## Install

Download the file for your platform from the [latest release](https://github.com/ForYouzi/scout/releases/latest):

| Platform | Apple Silicon / ARM64                     | Intel / x64                             |
| -------- | ----------------------------------------- | --------------------------------------- |
| macOS    | `Scout_<version>_macos_aarch64.dmg`       | `Scout_<version>_macos_x64.dmg`         |
| Windows  | `Scout_<version>_windows_arm64-setup.exe` | `Scout_<version>_windows_x64-setup.exe` |
| Linux    | `Scout_<version>_linux_aarch64.*`         | `Scout_<version>_linux_x86_64.*`        |

Linux files come as `.deb`, `.rpm`, and `.AppImage`. To verify a download, use the release's `SHA256SUMS` file.

Scout is not code-signed, so your system warns you the first time:

- **macOS:** move Scout to Applications, then run `xattr -dr com.apple.quarantine /Applications/Scout.app`.
- **Windows:** choose **More info → Run anyway**.
- **Linux AppImage:** run `chmod +x Scout_*.AppImage` first.

Scout installs next to Yaak and does not share data with it.

## Features

### Dynamic values, right in the request

Use environment variables and template functions anywhere: UUIDs, timestamps, hashes, or a value from another response.

<img src=".github/images/template.webp" alt="A JSON request body that uses the uuid.v4 template function, with the generated value in the response">

### GraphQL with your schema

Write a query with its variables below it. Scout reads the schema from your server.

<img src=".github/images/graphql.webp" alt="A GraphQL query with variables and its response">

### Make it yours

Scout starts with [Apollo](https://github.com/apollo-theme/apollo-theme) in dark or light, to match your system.
Or pick from dozens of other built-in themes.

<img src=".github/images/themes.webp" alt="The same request shown in the Apollo, Rosé Pine Dawn, Nord, and GitHub Light themes">

### And more

- **Import** from Postman, Insomnia, OpenAPI, Swagger, Bruno, or cURL.
- **Authenticate** with OAuth 1 and 2, JWT, AWS, Digest, NTLM, Basic, Bearer, or API keys.
- **Protect secrets** with encryption, and keep the key in your OS keychain.
- **Filter responses** with JSONPath or XPath.
- **Go back in time** to the request behind an old response, and restore it.
- **Sync to a folder** to version workspaces in Git or share them with Dropbox.
- **Extend it** with plugins for authentication, template functions, and themes.

[Yaak's documentation](https://yaak.app/docs) applies to Scout too.

## Contributing

Found a bug or have an idea? [Open an issue](https://github.com/ForYouzi/scout/issues).
See [CONTRIBUTING.md](CONTRIBUTING.md) to build, release, or sync Scout with Yaak.

## License

[MIT](LICENSE), copyright (c) 2024 Yaak. Scout is built from source by this fork and is not an official Yaak release.
