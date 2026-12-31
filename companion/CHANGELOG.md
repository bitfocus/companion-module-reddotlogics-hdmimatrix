# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Matrix model setting, which limits the choices to the 8 or 16 ports of the matrix. Existing connections are set to the RDL MX4k1616, with all 16 ports.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- Commands are sent right away instead of after a random delay of up to a second.

## [1.0.2]

- Last release for Companion 2.
