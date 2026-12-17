# Changelog

## [0.86.0](https://github.com/CaseMark/casedev-typescript/compare/v0.85.0...v0.86.0) (2026-12-17)


### Features

* **api:** api update ([c90c43c](https://github.com/CaseMark/casedev-typescript/commit/c90c43c9a3ec0c84f34d30a8cefb0ee22e513f3a))

## [0.85.0](https://github.com/CaseMark/casedev-typescript/compare/v0.84.0...v0.85.0) (2026-12-17)


### Features

* **api:** api update ([b2e7bc0](https://github.com/CaseMark/casedev-typescript/commit/b2e7bc0de1487ec713c0f5d769e49aa7d514fac6))

## [0.84.0](https://github.com/CaseMark/casedev-typescript/compare/v0.83.0...v0.84.0) (2026-12-16)


### Features

* **api:** api update ([73f5879](https://github.com/CaseMark/casedev-typescript/commit/73f58798f965135141872c69f5e4a97205574111))

## [0.83.0](https://github.com/CaseMark/casedev-typescript/compare/v0.82.0...v0.83.0) (2026-12-15)


### Features

* **api:** api update ([33444a2](https://github.com/CaseMark/casedev-typescript/commit/33444a2c051c4dabc1d954561a249e6deeb15f5c))

## [0.82.0](https://github.com/CaseMark/casedev-typescript/compare/v0.81.0...v0.82.0) (2026-12-14)


### Features

* **api:** api update ([c5ce331](https://github.com/CaseMark/casedev-typescript/commit/c5ce3316918f3e089080d66ff683cec3dd969370))

## [0.81.0](https://github.com/CaseMark/casedev-typescript/compare/v0.80.0...v0.81.0) (2026-12-12)


### Features

* **api:** api update ([c472d01](https://github.com/CaseMark/casedev-typescript/commit/c472d012c368b60de65cc5eb046854fe706c96e9))

## [0.80.0](https://github.com/CaseMark/casedev-typescript/compare/v0.79.0...v0.80.0) (2026-12-09)


### Features

* **api:** api update ([07c4573](https://github.com/CaseMark/casedev-typescript/commit/07c45738de4bd880882c8816c2949275a4d026f7))

## [0.79.0](https://github.com/CaseMark/casedev-typescript/compare/v0.78.0...v0.79.0) (2026-12-08)


### Features

* **api:** api update ([7d3d4c6](https://github.com/CaseMark/casedev-typescript/commit/7d3d4c658a448640efdc61b10a1bcc3c42e6b452))

## [0.78.0](https://github.com/CaseMark/casedev-typescript/compare/v0.77.0...v0.78.0) (2026-12-02)


### Features

* **api:** api update ([acc492c](https://github.com/CaseMark/casedev-typescript/commit/acc492c35ed6eea8b3c1432e5af50e7f8070313d))

## [0.77.0](https://github.com/CaseMark/casedev-typescript/compare/v0.76.0...v0.77.0) (2026-12-01)


### Features

* **api:** api update ([b221e7d](https://github.com/CaseMark/casedev-typescript/commit/b221e7d15e8d6ca04c6de575e7233c55fa30ae50))

## [0.76.0](https://github.com/CaseMark/casedev-typescript/compare/v0.75.0...v0.76.0) (2026-12-01)


### Features

* **api:** api update ([fda8d5e](https://github.com/CaseMark/casedev-typescript/commit/fda8d5e67a98578405f1f29039426cc76694912c))

## [0.75.0](https://github.com/CaseMark/casedev-typescript/compare/v0.74.0...v0.75.0) (2026-11-21)


### Features

* **api:** api update ([93610a7](https://github.com/CaseMark/casedev-typescript/commit/93610a7b93e002c4e636d0073d6448ecc5d7bf8f))

## [0.74.0](https://github.com/CaseMark/casedev-typescript/compare/v0.73.0...v0.74.0) (2026-11-19)


### Features

* **api:** api update ([723d7b2](https://github.com/CaseMark/casedev-typescript/commit/723d7b27e4f05f451f5e36da309ba935aa3d5a42))

## [0.73.0](https://github.com/CaseMark/casedev-typescript/compare/v0.72.0...v0.73.0) (2026-11-17)


### Features

* **api:** api update ([f1e8f54](https://github.com/CaseMark/casedev-typescript/commit/f1e8f5463d7ce2703cc683fa6c490fe5284bc4b3))

## [0.72.0](https://github.com/CaseMark/casedev-typescript/compare/v0.71.0...v0.72.0) (2026-10-15)


### Features

* **api:** add SEC XBRL financial data and skill alias metadata (CD-1816) ([55c7270](https://github.com/CaseMark/casedev-typescript/commit/55c72708d0a58899d0ef275b8fa3ee96c00a0469))

## [0.71.0](https://github.com/CaseMark/casedev-typescript/compare/v0.70.0...v0.71.0) (2026-10-14)


### Features

* **api:** CD-1814: add vault organization APIs and patched SDK dependencies ([5066779](https://github.com/CaseMark/casedev-typescript/commit/5066779eb0fa703f0b3047bd2bc8b16fab8bc767))

## [0.70.0](https://github.com/CaseMark/casedev-typescript/compare/v0.69.0...v0.70.0) (2026-10-06)


### Compatibility and migration

This pre-1.0 minor release includes breaking API signatures. Vault GraphRAG settings and graph/global/local/entity search modes are retired; use hybrid, fast, or vector search instead. Matter, party and work-item lists and multipart completion now expose typed response envelopes; consume pagination.next_cursor and pagination.has_more rather than assuming an array or empty response.

Migration examples and operational guidance: https://github.com/CaseMark/casedotdev-mono/blob/preview/stainless/RELEASE_RECONCILIATION.md. Connector token creation and webhook endpoint creation return one-time credentials; protect them and exclude responses from logs.

### Features

* **api:** api update ([3f69ee9](https://github.com/CaseMark/casedev-typescript/commit/3f69ee99618e0336f7b7bd4799aa860310519004))

## [0.69.0](https://github.com/CaseMark/casedev-typescript/compare/v0.68.0...v0.69.0) (2026-08-05)


### Features

* **api:** api update ([092cb9a](https://github.com/CaseMark/casedev-typescript/commit/092cb9a1e257c25d23dbbec49eaed0881a16f1f0))
* **api:** api update ([f292c48](https://github.com/CaseMark/casedev-typescript/commit/f292c481fe1ad02b845d846fa0951562b412e4cf))
* **api:** api update ([#6](https://github.com/CaseMark/casedev-typescript/issues/6)) ([1f2f4fb](https://github.com/CaseMark/casedev-typescript/commit/1f2f4fb19112b89138ea8847c973ee2aba0db33e))

## [0.68.0](https://github.com/CaseMark/casedev-typescript/compare/v0.67.2...v0.68.0) (2026-06-09)


### Features

* **api:** api update ([fbb916f](https://github.com/CaseMark/casedev-typescript/commit/fbb916f96b2683b2a8868ac8ef82cdc3f511c670))


### Chores

* use stable release metadata ([3c86df8](https://github.com/CaseMark/casedev-typescript/commit/3c86df8c4407a06b7295517265ee0ad9f4a923a8))

## 0.67.2 (2026-06-02)

Full Changelog: [v0.67.1...v0.67.2](https://github.com/CaseMark/casedev-typescript/compare/v0.67.1...v0.67.2)

### Bug Fixes

* publish npm package with OIDC-compatible npm ([fb8fa45](https://github.com/CaseMark/casedev-typescript/commit/fb8fa45c9b398ad72a0e013bd6b52a6938b70c66))

## 0.67.1 (2026-06-02)

Full Changelog: [v0.67.0...v0.67.1](https://github.com/CaseMark/casedev-typescript/compare/v0.67.0...v0.67.1)

### Bug Fixes

* use npm trusted publishing ([7f444c7](https://github.com/CaseMark/casedev-typescript/commit/7f444c75b011847ded09c93c1a0d5c7ad988ca15))

## [0.67.0](https://github.com/CaseMark/casedev-typescript/compare/v0.66.0...v0.67.0) (2026-06-01)


### Features

* **api:** api update ([2a9a7e1](https://github.com/CaseMark/casedev-typescript/commit/2a9a7e1c0380592fd93fcb78e7cc0bfe2f7c4f1f))
* **api:** api update ([51347fc](https://github.com/CaseMark/casedev-typescript/commit/51347fcbbca25505ebd59d525068e35466c828e5))

## 0.66.0 (2026-05-19)

Full Changelog: [v0.65.1...v0.66.0](https://github.com/CaseMark/casedev-typescript/compare/v0.65.1...v0.66.0)

### Features

* **api:** api update ([f3b1048](https://github.com/CaseMark/casedev-typescript/commit/f3b10487aca229c44417999cd005536b9eaa8370))

## 0.65.1 (2026-05-19)

Full Changelog: [v0.65.0...v0.65.1](https://github.com/CaseMark/casedev-typescript/compare/v0.65.0...v0.65.1)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([f1f4a98](https://github.com/CaseMark/casedev-typescript/commit/f1f4a9870bbd0c17293f7a9d074b053acc4fdc1a))


### Chores

* **tests:** remove redundant File import ([6cc90f6](https://github.com/CaseMark/casedev-typescript/commit/6cc90f6afc198781ce67988bb59a1805781a29cd))

## 0.65.0 (2026-05-15)

Full Changelog: [v0.64.2...v0.65.0](https://github.com/CaseMark/casedev-typescript/compare/v0.64.2...v0.65.0)

### Features

* **api:** api update ([390e8fc](https://github.com/CaseMark/casedev-typescript/commit/390e8fc2b08c01d4ac2dc8e9c58125b01bab343d))

## 0.64.2 (2026-05-13)

Full Changelog: [v0.64.1...v0.64.2](https://github.com/CaseMark/casedev-typescript/compare/v0.64.1...v0.64.2)

## 0.64.1 (2026-05-08)

Full Changelog: [v0.64.0...v0.64.1](https://github.com/CaseMark/casedev-typescript/compare/v0.64.0...v0.64.1)

### Chores

* redact api-key headers in debug logs ([bd8ba39](https://github.com/CaseMark/casedev-typescript/commit/bd8ba39ba62505e81918526f89f02f9cffe76363))

## 0.64.0 (2026-05-07)

Full Changelog: [v0.63.0...v0.64.0](https://github.com/CaseMark/casedev-typescript/compare/v0.63.0...v0.64.0)

### Features

* **api:** api update ([b7996db](https://github.com/CaseMark/casedev-typescript/commit/b7996dbe15c37c684aeeecf4ce180e45cf5ec663))

## 0.63.0 (2026-05-07)

Full Changelog: [v0.62.0...v0.63.0](https://github.com/CaseMark/casedev-typescript/compare/v0.62.0...v0.63.0)

### Features

* **api:** api update ([30ef0fd](https://github.com/CaseMark/casedev-typescript/commit/30ef0fd614b738d3f4181e41dd86ec29f73f202c))

## 0.62.0 (2026-05-07)

Full Changelog: [v0.61.0...v0.62.0](https://github.com/CaseMark/casedev-typescript/compare/v0.61.0...v0.62.0)

### Features

* **api:** api update ([bd5edd6](https://github.com/CaseMark/casedev-typescript/commit/bd5edd6886b68ce015799b6d6644f1fb1ad87305))

## 0.61.0 (2026-05-05)

Full Changelog: [v0.60.0...v0.61.0](https://github.com/CaseMark/casedev-typescript/compare/v0.60.0...v0.61.0)

### Features

* **api:** api update ([e6908ad](https://github.com/CaseMark/casedev-typescript/commit/e6908ad04d4d4af6e1d70c0966f2fb396b96e8fd))

## 0.60.0 (2026-04-29)

Full Changelog: [v0.59.0...v0.60.0](https://github.com/CaseMark/casedev-typescript/compare/v0.59.0...v0.60.0)

### Features

* **api:** api update ([6e1c9f2](https://github.com/CaseMark/casedev-typescript/commit/6e1c9f2dd6b0ef65d876d59022c736fae38702c1))
* **api:** api update ([8d4b465](https://github.com/CaseMark/casedev-typescript/commit/8d4b4654ee0df72dc606057f93afbb8d51c7a803))


### Chores

* **format:** run eslint and prettier separately ([59d1148](https://github.com/CaseMark/casedev-typescript/commit/59d1148084571b92dcb5e3ec1111e2943520fe5d))

## 0.59.0 (2026-04-29)

Full Changelog: [v0.58.0...v0.59.0](https://github.com/CaseMark/casedev-typescript/compare/v0.58.0...v0.59.0)

### Features

* **api:** api update ([5381640](https://github.com/CaseMark/casedev-typescript/commit/5381640aef0f4b6a469ebec743acd51f896306ea))

## 0.58.0 (2026-04-28)

Full Changelog: [v0.57.0...v0.58.0](https://github.com/CaseMark/casedev-typescript/compare/v0.57.0...v0.58.0)

### Features

* support setting headers via env ([085e4e6](https://github.com/CaseMark/casedev-typescript/commit/085e4e641e2f2004fdc38248d15de234491ef69e))


### Chores

* **internal:** codegen related update ([6e6ad73](https://github.com/CaseMark/casedev-typescript/commit/6e6ad73bfffe057acac6995d1e6509bdc2bdfe47))

## 0.57.0 (2026-04-24)

Full Changelog: [v0.56.0...v0.57.0](https://github.com/CaseMark/casedev-typescript/compare/v0.56.0...v0.57.0)

### Features

* **api:** api update ([db2822e](https://github.com/CaseMark/casedev-typescript/commit/db2822ed6468597a11c699ae69b01d8787da2c55))

## 0.56.0 (2026-04-24)

Full Changelog: [v0.55.0...v0.56.0](https://github.com/CaseMark/casedev-typescript/compare/v0.55.0...v0.56.0)

### Features

* **api:** api update ([c7b5e9c](https://github.com/CaseMark/casedev-typescript/commit/c7b5e9c47ab4982373643ccca087f3850656acab))

## 0.55.0 (2026-04-23)

Full Changelog: [v0.54.0...v0.55.0](https://github.com/CaseMark/casedev-typescript/compare/v0.54.0...v0.55.0)

### Features

* **api:** api update ([c242cdb](https://github.com/CaseMark/casedev-typescript/commit/c242cdb43b2c172c1c36e4e2527cce1e99c3c90b))

## 0.54.0 (2026-04-23)

Full Changelog: [v0.53.1...v0.54.0](https://github.com/CaseMark/casedev-typescript/compare/v0.53.1...v0.54.0)

### Features

* **api:** api update ([aacfc60](https://github.com/CaseMark/casedev-typescript/commit/aacfc60f91392725343916a9b622feb46a1f88ed))

## 0.53.1 (2026-04-23)

Full Changelog: [v0.53.0...v0.53.1](https://github.com/CaseMark/casedev-typescript/compare/v0.53.0...v0.53.1)

### Chores

* **internal:** more robust bootstrap script ([eae4cc7](https://github.com/CaseMark/casedev-typescript/commit/eae4cc7a93ce446735e96b4aeb5237f50468f931))

## 0.53.0 (2026-04-22)

Full Changelog: [v0.52.0...v0.53.0](https://github.com/CaseMark/casedev-typescript/compare/v0.52.0...v0.53.0)

### Features

* **api:** api update ([e79f50d](https://github.com/CaseMark/casedev-typescript/commit/e79f50d16a3cf48e6dd0484557358e2addcaf4a7))

## 0.52.0 (2026-04-22)

Full Changelog: [v0.51.0...v0.52.0](https://github.com/CaseMark/casedev-typescript/compare/v0.51.0...v0.52.0)

### Features

* **api:** api update ([6951686](https://github.com/CaseMark/casedev-typescript/commit/695168652cdc823c56143eb4238cf38a70589bfd))

## 0.51.0 (2026-04-21)

Full Changelog: [v0.50.0...v0.51.0](https://github.com/CaseMark/casedev-typescript/compare/v0.50.0...v0.51.0)

### Features

* **api:** api update ([1ded595](https://github.com/CaseMark/casedev-typescript/commit/1ded59567a025b38e523c81bab65c299e5de6c4e))

## 0.50.0 (2026-04-20)

Full Changelog: [v0.49.1...v0.50.0](https://github.com/CaseMark/casedev-typescript/compare/v0.49.1...v0.50.0)

### Features

* **api:** api update ([1dbaec9](https://github.com/CaseMark/casedev-typescript/commit/1dbaec9015945c229a3185c2f2730bdb8c2a03c6))

## 0.49.1 (2026-04-18)

Full Changelog: [v0.49.0...v0.49.1](https://github.com/CaseMark/casedev-typescript/compare/v0.49.0...v0.49.1)

### Chores

* **tests:** bump steady to v0.22.1 ([ca43017](https://github.com/CaseMark/casedev-typescript/commit/ca430173f3b64fa6b6918a44bc48ac21ff273cdc))

## 0.49.0 (2026-04-17)

Full Changelog: [v0.48.0...v0.49.0](https://github.com/CaseMark/casedev-typescript/compare/v0.48.0...v0.49.0)

### Features

* **api:** api update ([15d2322](https://github.com/CaseMark/casedev-typescript/commit/15d23221d5f304ff796e07db7f24807a24771eaf))

## 0.48.0 (2026-04-16)

Full Changelog: [v0.47.1...v0.48.0](https://github.com/CaseMark/casedev-typescript/compare/v0.47.1...v0.48.0)

### Features

* **api:** api update ([9a32b09](https://github.com/CaseMark/casedev-typescript/commit/9a32b092c035f5d37f9f1631621bb1523c497c0f))

## 0.47.1 (2026-04-16)

Full Changelog: [v0.47.0...v0.47.1](https://github.com/CaseMark/casedev-typescript/compare/v0.47.0...v0.47.1)

## 0.47.0 (2026-04-14)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/CaseMark/casedev-typescript/compare/v0.46.0...v0.47.0)

### Features

* **api:** api update ([be83ac7](https://github.com/CaseMark/casedev-typescript/commit/be83ac7748983d367121f79c24213e257fa191a2))

## 0.46.0 (2026-04-14)

Full Changelog: [v0.45.0...v0.46.0](https://github.com/CaseMark/casedev-typescript/compare/v0.45.0...v0.46.0)

### Features

* **api:** api update ([36779b2](https://github.com/CaseMark/casedev-typescript/commit/36779b23fbb028bf22ca2715638378ab9edb3604))

## 0.45.0 (2026-04-13)

Full Changelog: [v0.44.1...v0.45.0](https://github.com/CaseMark/casedev-typescript/compare/v0.44.1...v0.45.0)

### Features

* **api:** api update ([cc3cd52](https://github.com/CaseMark/casedev-typescript/commit/cc3cd52ded4b2f948918a6e2a696e0ea0262cdfb))

## 0.44.1 (2026-04-09)

Full Changelog: [v0.44.0...v0.44.1](https://github.com/CaseMark/casedev-typescript/compare/v0.44.0...v0.44.1)

### Chores

* **internal:** codegen related update ([6639fb8](https://github.com/CaseMark/casedev-typescript/commit/6639fb814c9576f34ab434ae6023d43fd79a4a56))

## 0.44.0 (2026-04-07)

Full Changelog: [v0.43.0...v0.44.0](https://github.com/CaseMark/casedev-typescript/compare/v0.43.0...v0.44.0)

### Features

* **api:** api update ([08b1d0f](https://github.com/CaseMark/casedev-typescript/commit/08b1d0f38dba0e965011ba76d0d84a0b09c0e10e))

## 0.43.0 (2026-04-07)

Full Changelog: [v0.42.0...v0.43.0](https://github.com/CaseMark/casedev-typescript/compare/v0.42.0...v0.43.0)

### Features

* **api:** api update ([cd53e8c](https://github.com/CaseMark/casedev-typescript/commit/cd53e8cb083c50b5e8d0c3d1a1f7cf0627ccb084))

## 0.42.0 (2026-04-07)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/CaseMark/casedev-typescript/compare/v0.41.0...v0.42.0)

### Features

* **api:** api update ([a5d011d](https://github.com/CaseMark/casedev-typescript/commit/a5d011de68c59311eb4fb7d3bd36e4094594248b))

## 0.41.0 (2026-04-05)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/CaseMark/casedev-typescript/compare/v0.40.0...v0.41.0)

### Features

* **api:** api update ([7031e94](https://github.com/CaseMark/casedev-typescript/commit/7031e948b738344f0f5173ccf181fc1c8aa4cd4e))

## 0.40.0 (2026-04-03)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/CaseMark/casedev-typescript/compare/v0.39.0...v0.40.0)

### Features

* **api:** api update ([478e148](https://github.com/CaseMark/casedev-typescript/commit/478e148e25fce6e3c0365f5e90fb4c6396120d38))

## 0.39.0 (2026-04-03)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/CaseMark/casedev-typescript/compare/v0.38.0...v0.39.0)

### Features

* **api:** api update ([b97e276](https://github.com/CaseMark/casedev-typescript/commit/b97e2769a81d4e1d205fc1828963454226670962))

## 0.38.0 (2026-04-01)

Full Changelog: [v0.37.2...v0.38.0](https://github.com/CaseMark/casedev-typescript/compare/v0.37.2...v0.38.0)

### Features

* **api:** api update ([416fd57](https://github.com/CaseMark/casedev-typescript/commit/416fd57c1c0036b5a748e6a9d4ee6d5ad5e07597))

## 0.37.2 (2026-04-01)

Full Changelog: [v0.37.1...v0.37.2](https://github.com/CaseMark/casedev-typescript/compare/v0.37.1...v0.37.2)

### Chores

* **tests:** bump steady to v0.20.2 ([4902572](https://github.com/CaseMark/casedev-typescript/commit/4902572412ac5f6c0c37012d99d72a1b2d7f54a2))

## 0.37.1 (2026-04-01)

Full Changelog: [v0.37.0...v0.37.1](https://github.com/CaseMark/casedev-typescript/compare/v0.37.0...v0.37.1)

### Chores

* **tests:** bump steady to v0.20.1 ([422b3d7](https://github.com/CaseMark/casedev-typescript/commit/422b3d7ba9d5c29b30fae06c5230efbbceef4364))

## 0.37.0 (2026-03-31)

Full Changelog: [v0.36.0...v0.37.0](https://github.com/CaseMark/casedev-typescript/compare/v0.36.0...v0.37.0)

### Features

* **api:** api update ([48902e3](https://github.com/CaseMark/casedev-typescript/commit/48902e3f3c44f6ef46f70c7f08f7fa011e266b25))

## 0.36.0 (2026-03-31)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/CaseMark/casedev-typescript/compare/v0.35.0...v0.36.0)

### Features

* **api:** api update ([11d129e](https://github.com/CaseMark/casedev-typescript/commit/11d129e88b2287ba63c3f70ed9e02a0873a0a18a))

## 0.35.0 (2026-03-30)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/CaseMark/casedev-typescript/compare/v0.34.0...v0.35.0)

### Features

* **api:** api update ([47ef9ac](https://github.com/CaseMark/casedev-typescript/commit/47ef9ac0d4f131d6fa8afd55757779faaa20ea41))
* **api:** api update ([295014a](https://github.com/CaseMark/casedev-typescript/commit/295014af37909d5798bf52f8adae1f00ed04cdc2))
* **api:** api update ([85f1de7](https://github.com/CaseMark/casedev-typescript/commit/85f1de7230a429db0fa31f73ddf1a300ad5957ab))
* **api:** api update ([55997fa](https://github.com/CaseMark/casedev-typescript/commit/55997fa626f5c9c236caae93437702f7e7c7ea20))
* **api:** api update ([d152ec6](https://github.com/CaseMark/casedev-typescript/commit/d152ec6e870794660144642a2475e10f38bf55fe))
* **api:** api update ([155de5c](https://github.com/CaseMark/casedev-typescript/commit/155de5c59ea4d82379587555df87401d7823b151))
* **api:** api update ([72c305e](https://github.com/CaseMark/casedev-typescript/commit/72c305e70e58f3d1c6d2269437223d34430c02db))
* **api:** api update ([24af57a](https://github.com/CaseMark/casedev-typescript/commit/24af57a285fb86282498da8d35faa2404038327e))
* **api:** api update ([fec2a94](https://github.com/CaseMark/casedev-typescript/commit/fec2a94ba8c1ed9bfbceb83fed32f2627aca00de))
* **api:** api update ([cac7847](https://github.com/CaseMark/casedev-typescript/commit/cac7847adef876c952f8b9070db65c4f571b99b8))
* **api:** api update ([38ac767](https://github.com/CaseMark/casedev-typescript/commit/38ac767e557ea2c0c206fceab96807b8c9f110c5))
* **api:** api update ([cf8d940](https://github.com/CaseMark/casedev-typescript/commit/cf8d940962070b1f94090e19c7a2bacdde07ca7b))
* **api:** api update ([7510f18](https://github.com/CaseMark/casedev-typescript/commit/7510f18eafe8d8c0af91671aaeec2f208223b361))
* **api:** api update ([3d6e949](https://github.com/CaseMark/casedev-typescript/commit/3d6e9497ba6b40244bf5d948f9dc2e1c210be083))
* **api:** api update ([688b703](https://github.com/CaseMark/casedev-typescript/commit/688b7035dc38da04af7d232c970669e4ef383832))
* **api:** api update ([b937238](https://github.com/CaseMark/casedev-typescript/commit/b9372389859f5624fb3648db1e0ab91850c62405))
* **api:** api update ([9a154f9](https://github.com/CaseMark/casedev-typescript/commit/9a154f9dc2a3e0b3c9cec36fc835f1dd1130b3d8))
* **api:** api update ([0a8ca76](https://github.com/CaseMark/casedev-typescript/commit/0a8ca76b156c61f2a6eb4305b2f59aaa56b4e8c1))
* **api:** api update ([b8e6b94](https://github.com/CaseMark/casedev-typescript/commit/b8e6b9486355312d12bbe250fea22038d0d1c392))
* **api:** api update ([cfa175f](https://github.com/CaseMark/casedev-typescript/commit/cfa175ff27ef5bc942689ce8fbb6c80d1678d914))
* **api:** api update ([d3ab53b](https://github.com/CaseMark/casedev-typescript/commit/d3ab53b8494e0db3e97ee25a79a0b8cef84d38ad))
* **api:** api update ([f6dd1a4](https://github.com/CaseMark/casedev-typescript/commit/f6dd1a4c8e459e48608c8905a39bbd0c6d2f2935))
* **api:** api update ([a1131a8](https://github.com/CaseMark/casedev-typescript/commit/a1131a82b0dd89b0a3109aafdc5a4ab7c182b0e2))
* **api:** api update ([a971f83](https://github.com/CaseMark/casedev-typescript/commit/a971f8351b0635980c509c271a884b4e9432abe6))
* **api:** api update ([47d671a](https://github.com/CaseMark/casedev-typescript/commit/47d671a2b6f1b4dcb5b46e664483b7362c3a9a89))
* **api:** api update ([4e7b54c](https://github.com/CaseMark/casedev-typescript/commit/4e7b54c72412bb242c2278bb1addb8d49da5fc65))
* **api:** api update ([05cd3b7](https://github.com/CaseMark/casedev-typescript/commit/05cd3b7d8def834fe4e4437f65c2d3f4fd214f33))
* **api:** api update ([04e7588](https://github.com/CaseMark/casedev-typescript/commit/04e7588e9b00fc1b3dcd431cc7b315fe4707df27))
* **api:** api update ([242d9d4](https://github.com/CaseMark/casedev-typescript/commit/242d9d49ccce4e6849ac3e35df6d8f52937ac9a0))
* **api:** api update ([9c6b04f](https://github.com/CaseMark/casedev-typescript/commit/9c6b04fd727f8eff63a8f4f8cb0036679a84d750))
* **api:** api update ([c5f8c35](https://github.com/CaseMark/casedev-typescript/commit/c5f8c35ca0b7fef84d543e0ebb5a49d41671828d))
* **api:** api update ([bc64669](https://github.com/CaseMark/casedev-typescript/commit/bc646693f44ac461815513faace759abaa2c561c))
* **api:** api update ([d631329](https://github.com/CaseMark/casedev-typescript/commit/d631329657db007611178a90ac78580ade5dd233))
* **api:** api update ([70f5258](https://github.com/CaseMark/casedev-typescript/commit/70f525856a75f8fa0d0f489fea35106e2151718a))
* **api:** api update ([775aef4](https://github.com/CaseMark/casedev-typescript/commit/775aef480f94923ec75231037bba7e86ea23eb0a))
* **api:** api update ([3b2bd15](https://github.com/CaseMark/casedev-typescript/commit/3b2bd156ad80a3ad2287803cfa7d17434827a84f))
* **api:** api update ([86d7dd9](https://github.com/CaseMark/casedev-typescript/commit/86d7dd98f6201b6aae6cf9fa71e3990d64bdfb52))
* **api:** api update ([415cc43](https://github.com/CaseMark/casedev-typescript/commit/415cc43d5f37179f65873e0e7d882a3d9601e753))
* **api:** api update ([8da4c1c](https://github.com/CaseMark/casedev-typescript/commit/8da4c1c008f21d17041bc753b9a63a08560381ca))
* **api:** api update ([058680f](https://github.com/CaseMark/casedev-typescript/commit/058680fa6d3d30c1bb166cbb1dc38ee993e5f838))
* **api:** api update ([5d21cab](https://github.com/CaseMark/casedev-typescript/commit/5d21cab6845ee3051443bf17f0bf416bba934379))
* **api:** api update ([a1aba0e](https://github.com/CaseMark/casedev-typescript/commit/a1aba0e68581c7c209f76c318fe7c139c12a20c6))
* **api:** api update ([a60d1d6](https://github.com/CaseMark/casedev-typescript/commit/a60d1d6309830532060c407556faf73dc88b46e2))
* **api:** api update ([1c5ecad](https://github.com/CaseMark/casedev-typescript/commit/1c5ecadc66adf22503b9d67ad38e195169e7c86f))
* **api:** api update ([e1498d6](https://github.com/CaseMark/casedev-typescript/commit/e1498d645e3ad94767b105439525a9e7bfe70b31))
* **api:** api update ([283e72f](https://github.com/CaseMark/casedev-typescript/commit/283e72ff2d3b365cb63a0aa7c9ee5afe3b849516))
* **api:** api update ([5d4e6b9](https://github.com/CaseMark/casedev-typescript/commit/5d4e6b97e4cda65f33da80aa71ce128e9160f821))
* **api:** api update ([fff3fc7](https://github.com/CaseMark/casedev-typescript/commit/fff3fc7071083569f368eda44ad92fa9c93791ac))
* **api:** api update ([8dffbce](https://github.com/CaseMark/casedev-typescript/commit/8dffbce51a404fdc9c6d9156ab051c13dec948e8))
* **api:** api update ([1c84df1](https://github.com/CaseMark/casedev-typescript/commit/1c84df1e42c7898c6db3df7e1fdc5d44e454d685))
* **api:** api update ([cc9ca9a](https://github.com/CaseMark/casedev-typescript/commit/cc9ca9a848e9ca0b40db4247e10bde2144156652))
* **api:** api update ([7aab1c5](https://github.com/CaseMark/casedev-typescript/commit/7aab1c5e61966057e0ddaa2ebc929177bb881f3b))
* **api:** api update ([baac271](https://github.com/CaseMark/casedev-typescript/commit/baac27119c7494ec73f749d89a756086b68365c1))
* **api:** api update ([9e852ec](https://github.com/CaseMark/casedev-typescript/commit/9e852ec7d400e13a6e13b4b2b525646983621e14))
* **api:** api update ([80d58cc](https://github.com/CaseMark/casedev-typescript/commit/80d58cc3bf13e9b591a3c59fa45f53b10810064e))
* **api:** api update ([a35e78b](https://github.com/CaseMark/casedev-typescript/commit/a35e78b35bb1c51f32f0a5de2aa3c66a01c6b833))
* **api:** api update ([73e2aa8](https://github.com/CaseMark/casedev-typescript/commit/73e2aa854840b1dcd4b83656ad9099d3c8c4bb02))
* **api:** api update ([cada234](https://github.com/CaseMark/casedev-typescript/commit/cada234dd08bd3c918f8cb1a0dc7104b2c8731e4))
* **api:** api update ([b6b88e0](https://github.com/CaseMark/casedev-typescript/commit/b6b88e05ef4ab7992ea8f8a90cfdc257c556002a))
* **api:** api update ([2f1d0e1](https://github.com/CaseMark/casedev-typescript/commit/2f1d0e1a337ca74a45a770c73d1d067ad472f62d))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([0f224e3](https://github.com/CaseMark/casedev-typescript/commit/0f224e32d9bb668a0870d1a4f497ff78950bbd72))
* **client:** avoid removing abort listener too early ([f29ab74](https://github.com/CaseMark/casedev-typescript/commit/f29ab74565146786e22279fb45bb47d999671731))
* **client:** preserve URL params already embedded in path ([dbfb4d9](https://github.com/CaseMark/casedev-typescript/commit/dbfb4d9e12371aa131f065de6fe2e051f755f914))
* deduplicate CI Slack alerts at workflow level, not PR level ([#38](https://github.com/CaseMark/casedev-typescript/issues/38)) ([b54525e](https://github.com/CaseMark/casedev-typescript/commit/b54525e256daf14253137600ae4282e6847bb8f2))
* **docs/contributing:** correct pnpm link command ([141e1fc](https://github.com/CaseMark/casedev-typescript/commit/141e1fcae4839099f47b1d1c18cdaed1dd4a96d5))
* **internal:** skip tests that depend on mock server ([5d78912](https://github.com/CaseMark/casedev-typescript/commit/5d78912d48af0f4383d3799d017eaaa849daab25))
* **mcp:** correct code tool API endpoint ([c3f0077](https://github.com/CaseMark/casedev-typescript/commit/c3f00776bea380dea37c24d8865ead355c39e4e4))
* **mcp:** return correct lines on typescript errors ([0d4439c](https://github.com/CaseMark/casedev-typescript/commit/0d4439cd023f725315dd5ad0f2c124e85384ff32))
* only alert on CI failure for PRs targeting main ([2be5336](https://github.com/CaseMark/casedev-typescript/commit/2be5336692fdc335454988b5b3d6f494d11523d0))
* only alert Slack on CI failure for main branch ([e315a9f](https://github.com/CaseMark/casedev-typescript/commit/e315a9f7a5825c6b7ba3f9d3cdd5c3160a966c37))
* prevent duplicate Slack alerts from release-please branches ([cc6658f](https://github.com/CaseMark/casedev-typescript/commit/cc6658f72b540ef69b4cbd75bf2a9bffeeeca486))
* resolve CI failure in smoke test integration ([e2589df](https://github.com/CaseMark/casedev-typescript/commit/e2589df82f86373bb45cfdd5bc3ee53295513639))


### Chores

* break long lines in snippets into multiline ([710a3a9](https://github.com/CaseMark/casedev-typescript/commit/710a3a93a4de5383201b1b2245c690159e262ab2))
* **ci:** skip lint on metadata-only changes ([963fab0](https://github.com/CaseMark/casedev-typescript/commit/963fab0611ccc9f188a34784d0f6b01ad89de7c0))
* **ci:** skip uploading artifacts on stainless-internal branches ([ffb9737](https://github.com/CaseMark/casedev-typescript/commit/ffb973737ca68499087fd43178e899d2be162124))
* **ci:** upgrade `actions/github-script` ([daf5965](https://github.com/CaseMark/casedev-typescript/commit/daf5965f5a477981e2739168d55d8ef772d70fbb))
* **client:** do not parse responses with empty content-length ([02ce6b3](https://github.com/CaseMark/casedev-typescript/commit/02ce6b3b0455cb2e0d68ccaf06030e8afa879e51))
* **client:** fix logger property type ([3ea8a3a](https://github.com/CaseMark/casedev-typescript/commit/3ea8a3a847e43624c25bd3d4a515b5b9fef5c872))
* **client:** restructure abort controller binding ([a4325a6](https://github.com/CaseMark/casedev-typescript/commit/a4325a6e2811acfbc911848bd66a0f745482c991))
* **internal/client:** fix form-urlencoded requests ([0414fb1](https://github.com/CaseMark/casedev-typescript/commit/0414fb1dd32b585d1e64ca40954914a1d6109a97))
* **internal:** avoid type checking errors with ts-reset ([f646ba7](https://github.com/CaseMark/casedev-typescript/commit/f646ba718cb50c0d5054b24cb4f6c60dd400132f))
* **internal:** codegen related update ([3ec4ffc](https://github.com/CaseMark/casedev-typescript/commit/3ec4ffc34bf3b6bf89d133abdeddc70b38535a36))
* **internal:** codegen related update ([ccd0f92](https://github.com/CaseMark/casedev-typescript/commit/ccd0f9207763908aba1162e4edba2691fa53ede7))
* **internal:** codegen related update ([22281b5](https://github.com/CaseMark/casedev-typescript/commit/22281b5d317f625980150c467dc04ca6fa8d8e85))
* **internal:** codegen related update ([86e3cf6](https://github.com/CaseMark/casedev-typescript/commit/86e3cf6fb5a87915c8ab00ecdea03ce33294f605))
* **internal:** configure pnpm minimumReleaseAge to 1 day ([2c04d1d](https://github.com/CaseMark/casedev-typescript/commit/2c04d1dc612c3f0fb5f30dfb978e5e37c20bcc1e))
* **internal:** move stringifyQuery implementation to internal function ([603e0f9](https://github.com/CaseMark/casedev-typescript/commit/603e0f9fe5c53003fd94348ee69838b0a998270d))
* **internal:** remove mock server code ([e8fd1a0](https://github.com/CaseMark/casedev-typescript/commit/e8fd1a084dc9d50146f6afb589a2699c012323c4))
* **internal:** tweak CI branches ([29109b6](https://github.com/CaseMark/casedev-typescript/commit/29109b6eaa36ca250d71d040a09d3a5ec52c0525))
* **internal:** update `actions/checkout` version ([3c5db11](https://github.com/CaseMark/casedev-typescript/commit/3c5db1116a97647d2f1e94ceb03070fc95783fa8))
* **internal:** update dependencies to address dependabot vulnerabilities ([6e6cbc2](https://github.com/CaseMark/casedev-typescript/commit/6e6cbc239fe77350aec823136414723af0dc5095))
* **internal:** update gitignore ([54587ce](https://github.com/CaseMark/casedev-typescript/commit/54587ce67bc4a590faa5c0d0198bdb859c68f920))
* **internal:** update lock file ([96be03d](https://github.com/CaseMark/casedev-typescript/commit/96be03dab3c306c5eef7e75f11a901a006e961d1))
* **internal:** update multipart form array serialization ([ff0880a](https://github.com/CaseMark/casedev-typescript/commit/ff0880ac9d48dafdf0fce3fdfb8945eee5ddc3b8))
* **internal:** upgrade babel, qs, js-yaml ([da15ea4](https://github.com/CaseMark/casedev-typescript/commit/da15ea4b6d61acdcb3e52367fcd2707665102a3b))
* **internal:** upgrade brace-expansion and @babel/helpers ([bf44145](https://github.com/CaseMark/casedev-typescript/commit/bf441450daf5552ea338640a956ee426ef4ce1ee))
* **internal:** upgrade eslint ([ca536a8](https://github.com/CaseMark/casedev-typescript/commit/ca536a8b619767e8b12bd6854c731401384ea354))
* **internal:** upgrade pnpm ([3441400](https://github.com/CaseMark/casedev-typescript/commit/344140014eae3be01f4bf0d9e6484d5344cde9f1))
* **internal:** upgrade pnpm version ([84239e3](https://github.com/CaseMark/casedev-typescript/commit/84239e3eba65a9371e5f1f30e4fff53e45970e8d))
* replace PR open Slack alert with CI failure alert ([0682f1b](https://github.com/CaseMark/casedev-typescript/commit/0682f1bffc40b281b7274826440a3d1072a08d5e))
* **test:** do not count install time for mock server timeout ([f494909](https://github.com/CaseMark/casedev-typescript/commit/f49490924562a6c2af431e5a5b5bfc577dd0cf5b))
* **tests:** bump steady to v0.19.4 ([acfde15](https://github.com/CaseMark/casedev-typescript/commit/acfde1504beaf6d29d587f1767930974ee38eadf))
* **tests:** bump steady to v0.19.5 ([8b43e19](https://github.com/CaseMark/casedev-typescript/commit/8b43e19b9e53f17ae0b1d59737a560b689686a24))
* **tests:** bump steady to v0.19.6 ([cfcf6ff](https://github.com/CaseMark/casedev-typescript/commit/cfcf6ff52775f7c2338b6a4c2d0d2cdde1b41a4c))
* **tests:** bump steady to v0.19.7 ([2be3cee](https://github.com/CaseMark/casedev-typescript/commit/2be3ceedfb803ae514c8d4e3144619aad2c26fee))
* trigger CI for auto-merge ([007c628](https://github.com/CaseMark/casedev-typescript/commit/007c62875b52f6bf9b5c649ec869a661d5693504))
* update mock server docs ([8c1f50d](https://github.com/CaseMark/casedev-typescript/commit/8c1f50dc7e9403cf55d2e592fcde88d30c683ab8))
* update SDK settings ([2525851](https://github.com/CaseMark/casedev-typescript/commit/2525851cf7616544657c1058dc59466818c379fb))


### Refactors

* **tests:** switch from prism to steady ([7d99ee3](https://github.com/CaseMark/casedev-typescript/commit/7d99ee3eb943954addc17216905837ab8b00cac9))

## 0.34.0 (2026-03-30)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/CaseMark/casedev-typescript/compare/v0.33.0...v0.34.0)

### Features

* **api:** api update ([47ef9ac](https://github.com/CaseMark/casedev-typescript/commit/47ef9ac0d4f131d6fa8afd55757779faaa20ea41))

## 0.33.0 (2026-03-28)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/CaseMark/casedev-typescript/compare/v0.32.0...v0.33.0)

### Features

* **api:** api update ([295014a](https://github.com/CaseMark/casedev-typescript/commit/295014af37909d5798bf52f8adae1f00ed04cdc2))

## 0.32.0 (2026-03-27)

Full Changelog: [v0.31.4...v0.32.0](https://github.com/CaseMark/casedev-typescript/compare/v0.31.4...v0.32.0)

### Features

* **api:** api update ([85f1de7](https://github.com/CaseMark/casedev-typescript/commit/85f1de7230a429db0fa31f73ddf1a300ad5957ab))

## 0.31.4 (2026-03-27)

Full Changelog: [v0.31.3...v0.31.4](https://github.com/CaseMark/casedev-typescript/compare/v0.31.3...v0.31.4)

### Chores

* **internal:** update multipart form array serialization ([ff0880a](https://github.com/CaseMark/casedev-typescript/commit/ff0880ac9d48dafdf0fce3fdfb8945eee5ddc3b8))

## 0.31.3 (2026-03-25)

Full Changelog: [v0.31.2...v0.31.3](https://github.com/CaseMark/casedev-typescript/compare/v0.31.2...v0.31.3)

### Chores

* **ci:** skip lint on metadata-only changes ([963fab0](https://github.com/CaseMark/casedev-typescript/commit/963fab0611ccc9f188a34784d0f6b01ad89de7c0))
* **tests:** bump steady to v0.19.7 ([2be3cee](https://github.com/CaseMark/casedev-typescript/commit/2be3ceedfb803ae514c8d4e3144619aad2c26fee))

## 0.31.2 (2026-03-24)

Full Changelog: [v0.31.1...v0.31.2](https://github.com/CaseMark/casedev-typescript/compare/v0.31.1...v0.31.2)

### Chores

* **tests:** bump steady to v0.19.6 ([cfcf6ff](https://github.com/CaseMark/casedev-typescript/commit/cfcf6ff52775f7c2338b6a4c2d0d2cdde1b41a4c))

## 0.31.1 (2026-03-24)

Full Changelog: [v0.31.0...v0.31.1](https://github.com/CaseMark/casedev-typescript/compare/v0.31.0...v0.31.1)

### Chores

* **internal:** update gitignore ([54587ce](https://github.com/CaseMark/casedev-typescript/commit/54587ce67bc4a590faa5c0d0198bdb859c68f920))

## 0.31.0 (2026-03-21)

Full Changelog: [v0.30.3...v0.31.0](https://github.com/CaseMark/casedev-typescript/compare/v0.30.3...v0.31.0)

### Features

* **api:** api update ([55997fa](https://github.com/CaseMark/casedev-typescript/commit/55997fa626f5c9c236caae93437702f7e7c7ea20))
* **api:** api update ([d152ec6](https://github.com/CaseMark/casedev-typescript/commit/d152ec6e870794660144642a2475e10f38bf55fe))
* **api:** api update ([155de5c](https://github.com/CaseMark/casedev-typescript/commit/155de5c59ea4d82379587555df87401d7823b151))
* **api:** api update ([72c305e](https://github.com/CaseMark/casedev-typescript/commit/72c305e70e58f3d1c6d2269437223d34430c02db))
* **api:** api update ([24af57a](https://github.com/CaseMark/casedev-typescript/commit/24af57a285fb86282498da8d35faa2404038327e))
* **api:** api update ([fec2a94](https://github.com/CaseMark/casedev-typescript/commit/fec2a94ba8c1ed9bfbceb83fed32f2627aca00de))
* **api:** api update ([cac7847](https://github.com/CaseMark/casedev-typescript/commit/cac7847adef876c952f8b9070db65c4f571b99b8))
* **api:** api update ([38ac767](https://github.com/CaseMark/casedev-typescript/commit/38ac767e557ea2c0c206fceab96807b8c9f110c5))
* **api:** api update ([cf8d940](https://github.com/CaseMark/casedev-typescript/commit/cf8d940962070b1f94090e19c7a2bacdde07ca7b))
* **api:** api update ([7510f18](https://github.com/CaseMark/casedev-typescript/commit/7510f18eafe8d8c0af91671aaeec2f208223b361))
* **api:** api update ([3d6e949](https://github.com/CaseMark/casedev-typescript/commit/3d6e9497ba6b40244bf5d948f9dc2e1c210be083))
* **api:** api update ([688b703](https://github.com/CaseMark/casedev-typescript/commit/688b7035dc38da04af7d232c970669e4ef383832))
* **api:** api update ([b937238](https://github.com/CaseMark/casedev-typescript/commit/b9372389859f5624fb3648db1e0ab91850c62405))
* **api:** api update ([9a154f9](https://github.com/CaseMark/casedev-typescript/commit/9a154f9dc2a3e0b3c9cec36fc835f1dd1130b3d8))
* **api:** api update ([0a8ca76](https://github.com/CaseMark/casedev-typescript/commit/0a8ca76b156c61f2a6eb4305b2f59aaa56b4e8c1))
* **api:** api update ([b8e6b94](https://github.com/CaseMark/casedev-typescript/commit/b8e6b9486355312d12bbe250fea22038d0d1c392))
* **api:** api update ([cfa175f](https://github.com/CaseMark/casedev-typescript/commit/cfa175ff27ef5bc942689ce8fbb6c80d1678d914))
* **api:** api update ([d3ab53b](https://github.com/CaseMark/casedev-typescript/commit/d3ab53b8494e0db3e97ee25a79a0b8cef84d38ad))
* **api:** api update ([f6dd1a4](https://github.com/CaseMark/casedev-typescript/commit/f6dd1a4c8e459e48608c8905a39bbd0c6d2f2935))
* **api:** api update ([a1131a8](https://github.com/CaseMark/casedev-typescript/commit/a1131a82b0dd89b0a3109aafdc5a4ab7c182b0e2))
* **api:** api update ([a971f83](https://github.com/CaseMark/casedev-typescript/commit/a971f8351b0635980c509c271a884b4e9432abe6))
* **api:** api update ([47d671a](https://github.com/CaseMark/casedev-typescript/commit/47d671a2b6f1b4dcb5b46e664483b7362c3a9a89))
* **api:** api update ([4e7b54c](https://github.com/CaseMark/casedev-typescript/commit/4e7b54c72412bb242c2278bb1addb8d49da5fc65))
* **api:** api update ([05cd3b7](https://github.com/CaseMark/casedev-typescript/commit/05cd3b7d8def834fe4e4437f65c2d3f4fd214f33))
* **api:** api update ([04e7588](https://github.com/CaseMark/casedev-typescript/commit/04e7588e9b00fc1b3dcd431cc7b315fe4707df27))
* **api:** api update ([242d9d4](https://github.com/CaseMark/casedev-typescript/commit/242d9d49ccce4e6849ac3e35df6d8f52937ac9a0))
* **api:** api update ([9c6b04f](https://github.com/CaseMark/casedev-typescript/commit/9c6b04fd727f8eff63a8f4f8cb0036679a84d750))
* **api:** api update ([c5f8c35](https://github.com/CaseMark/casedev-typescript/commit/c5f8c35ca0b7fef84d543e0ebb5a49d41671828d))
* **api:** api update ([bc64669](https://github.com/CaseMark/casedev-typescript/commit/bc646693f44ac461815513faace759abaa2c561c))
* **api:** api update ([d631329](https://github.com/CaseMark/casedev-typescript/commit/d631329657db007611178a90ac78580ade5dd233))
* **api:** api update ([70f5258](https://github.com/CaseMark/casedev-typescript/commit/70f525856a75f8fa0d0f489fea35106e2151718a))
* **api:** api update ([775aef4](https://github.com/CaseMark/casedev-typescript/commit/775aef480f94923ec75231037bba7e86ea23eb0a))
* **api:** api update ([3b2bd15](https://github.com/CaseMark/casedev-typescript/commit/3b2bd156ad80a3ad2287803cfa7d17434827a84f))
* **api:** api update ([86d7dd9](https://github.com/CaseMark/casedev-typescript/commit/86d7dd98f6201b6aae6cf9fa71e3990d64bdfb52))
* **api:** api update ([415cc43](https://github.com/CaseMark/casedev-typescript/commit/415cc43d5f37179f65873e0e7d882a3d9601e753))
* **api:** api update ([8da4c1c](https://github.com/CaseMark/casedev-typescript/commit/8da4c1c008f21d17041bc753b9a63a08560381ca))
* **api:** api update ([058680f](https://github.com/CaseMark/casedev-typescript/commit/058680fa6d3d30c1bb166cbb1dc38ee993e5f838))
* **api:** api update ([5d21cab](https://github.com/CaseMark/casedev-typescript/commit/5d21cab6845ee3051443bf17f0bf416bba934379))
* **api:** api update ([a1aba0e](https://github.com/CaseMark/casedev-typescript/commit/a1aba0e68581c7c209f76c318fe7c139c12a20c6))
* **api:** api update ([a60d1d6](https://github.com/CaseMark/casedev-typescript/commit/a60d1d6309830532060c407556faf73dc88b46e2))
* **api:** api update ([1c5ecad](https://github.com/CaseMark/casedev-typescript/commit/1c5ecadc66adf22503b9d67ad38e195169e7c86f))
* **api:** api update ([e1498d6](https://github.com/CaseMark/casedev-typescript/commit/e1498d645e3ad94767b105439525a9e7bfe70b31))
* **api:** api update ([283e72f](https://github.com/CaseMark/casedev-typescript/commit/283e72ff2d3b365cb63a0aa7c9ee5afe3b849516))
* **api:** api update ([5d4e6b9](https://github.com/CaseMark/casedev-typescript/commit/5d4e6b97e4cda65f33da80aa71ce128e9160f821))
* **api:** api update ([fff3fc7](https://github.com/CaseMark/casedev-typescript/commit/fff3fc7071083569f368eda44ad92fa9c93791ac))
* **api:** api update ([8dffbce](https://github.com/CaseMark/casedev-typescript/commit/8dffbce51a404fdc9c6d9156ab051c13dec948e8))
* **api:** api update ([1c84df1](https://github.com/CaseMark/casedev-typescript/commit/1c84df1e42c7898c6db3df7e1fdc5d44e454d685))
* **api:** api update ([cc9ca9a](https://github.com/CaseMark/casedev-typescript/commit/cc9ca9a848e9ca0b40db4247e10bde2144156652))
* **api:** api update ([7aab1c5](https://github.com/CaseMark/casedev-typescript/commit/7aab1c5e61966057e0ddaa2ebc929177bb881f3b))
* **api:** api update ([baac271](https://github.com/CaseMark/casedev-typescript/commit/baac27119c7494ec73f749d89a756086b68365c1))
* **api:** api update ([9e852ec](https://github.com/CaseMark/casedev-typescript/commit/9e852ec7d400e13a6e13b4b2b525646983621e14))
* **api:** api update ([80d58cc](https://github.com/CaseMark/casedev-typescript/commit/80d58cc3bf13e9b591a3c59fa45f53b10810064e))
* **api:** api update ([a35e78b](https://github.com/CaseMark/casedev-typescript/commit/a35e78b35bb1c51f32f0a5de2aa3c66a01c6b833))
* **api:** api update ([73e2aa8](https://github.com/CaseMark/casedev-typescript/commit/73e2aa854840b1dcd4b83656ad9099d3c8c4bb02))
* **api:** api update ([cada234](https://github.com/CaseMark/casedev-typescript/commit/cada234dd08bd3c918f8cb1a0dc7104b2c8731e4))
* **api:** api update ([b6b88e0](https://github.com/CaseMark/casedev-typescript/commit/b6b88e05ef4ab7992ea8f8a90cfdc257c556002a))
* **api:** api update ([2f1d0e1](https://github.com/CaseMark/casedev-typescript/commit/2f1d0e1a337ca74a45a770c73d1d067ad472f62d))
* **api:** api update ([e5d4745](https://github.com/CaseMark/casedev-typescript/commit/e5d474570893acb3f2f80fbd9824554bd3a69883))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([0f224e3](https://github.com/CaseMark/casedev-typescript/commit/0f224e32d9bb668a0870d1a4f497ff78950bbd72))
* **client:** avoid removing abort listener too early ([f29ab74](https://github.com/CaseMark/casedev-typescript/commit/f29ab74565146786e22279fb45bb47d999671731))
* **client:** preserve URL params already embedded in path ([dbfb4d9](https://github.com/CaseMark/casedev-typescript/commit/dbfb4d9e12371aa131f065de6fe2e051f755f914))
* deduplicate CI Slack alerts at workflow level, not PR level ([#38](https://github.com/CaseMark/casedev-typescript/issues/38)) ([b54525e](https://github.com/CaseMark/casedev-typescript/commit/b54525e256daf14253137600ae4282e6847bb8f2))
* **docs/contributing:** correct pnpm link command ([141e1fc](https://github.com/CaseMark/casedev-typescript/commit/141e1fcae4839099f47b1d1c18cdaed1dd4a96d5))
* **internal:** skip tests that depend on mock server ([5d78912](https://github.com/CaseMark/casedev-typescript/commit/5d78912d48af0f4383d3799d017eaaa849daab25))
* **mcp:** correct code tool API endpoint ([c3f0077](https://github.com/CaseMark/casedev-typescript/commit/c3f00776bea380dea37c24d8865ead355c39e4e4))
* **mcp:** return correct lines on typescript errors ([0d4439c](https://github.com/CaseMark/casedev-typescript/commit/0d4439cd023f725315dd5ad0f2c124e85384ff32))
* only alert on CI failure for PRs targeting main ([2be5336](https://github.com/CaseMark/casedev-typescript/commit/2be5336692fdc335454988b5b3d6f494d11523d0))
* only alert Slack on CI failure for main branch ([e315a9f](https://github.com/CaseMark/casedev-typescript/commit/e315a9f7a5825c6b7ba3f9d3cdd5c3160a966c37))
* prevent duplicate Slack alerts from release-please branches ([cc6658f](https://github.com/CaseMark/casedev-typescript/commit/cc6658f72b540ef69b4cbd75bf2a9bffeeeca486))
* resolve CI failure in smoke test integration ([e2589df](https://github.com/CaseMark/casedev-typescript/commit/e2589df82f86373bb45cfdd5bc3ee53295513639))


### Chores

* break long lines in snippets into multiline ([710a3a9](https://github.com/CaseMark/casedev-typescript/commit/710a3a93a4de5383201b1b2245c690159e262ab2))
* **ci:** skip uploading artifacts on stainless-internal branches ([ffb9737](https://github.com/CaseMark/casedev-typescript/commit/ffb973737ca68499087fd43178e899d2be162124))
* **ci:** upgrade `actions/github-script` ([daf5965](https://github.com/CaseMark/casedev-typescript/commit/daf5965f5a477981e2739168d55d8ef772d70fbb))
* **client:** do not parse responses with empty content-length ([02ce6b3](https://github.com/CaseMark/casedev-typescript/commit/02ce6b3b0455cb2e0d68ccaf06030e8afa879e51))
* **client:** fix logger property type ([3ea8a3a](https://github.com/CaseMark/casedev-typescript/commit/3ea8a3a847e43624c25bd3d4a515b5b9fef5c872))
* **client:** restructure abort controller binding ([a4325a6](https://github.com/CaseMark/casedev-typescript/commit/a4325a6e2811acfbc911848bd66a0f745482c991))
* **internal/client:** fix form-urlencoded requests ([0414fb1](https://github.com/CaseMark/casedev-typescript/commit/0414fb1dd32b585d1e64ca40954914a1d6109a97))
* **internal:** avoid type checking errors with ts-reset ([f646ba7](https://github.com/CaseMark/casedev-typescript/commit/f646ba718cb50c0d5054b24cb4f6c60dd400132f))
* **internal:** codegen related update ([3ec4ffc](https://github.com/CaseMark/casedev-typescript/commit/3ec4ffc34bf3b6bf89d133abdeddc70b38535a36))
* **internal:** codegen related update ([ccd0f92](https://github.com/CaseMark/casedev-typescript/commit/ccd0f9207763908aba1162e4edba2691fa53ede7))
* **internal:** codegen related update ([22281b5](https://github.com/CaseMark/casedev-typescript/commit/22281b5d317f625980150c467dc04ca6fa8d8e85))
* **internal:** codegen related update ([86e3cf6](https://github.com/CaseMark/casedev-typescript/commit/86e3cf6fb5a87915c8ab00ecdea03ce33294f605))
* **internal:** configure pnpm minimumReleaseAge to 1 day ([2c04d1d](https://github.com/CaseMark/casedev-typescript/commit/2c04d1dc612c3f0fb5f30dfb978e5e37c20bcc1e))
* **internal:** move stringifyQuery implementation to internal function ([603e0f9](https://github.com/CaseMark/casedev-typescript/commit/603e0f9fe5c53003fd94348ee69838b0a998270d))
* **internal:** remove mock server code ([e8fd1a0](https://github.com/CaseMark/casedev-typescript/commit/e8fd1a084dc9d50146f6afb589a2699c012323c4))
* **internal:** tweak CI branches ([29109b6](https://github.com/CaseMark/casedev-typescript/commit/29109b6eaa36ca250d71d040a09d3a5ec52c0525))
* **internal:** update `actions/checkout` version ([3c5db11](https://github.com/CaseMark/casedev-typescript/commit/3c5db1116a97647d2f1e94ceb03070fc95783fa8))
* **internal:** update dependencies to address dependabot vulnerabilities ([6e6cbc2](https://github.com/CaseMark/casedev-typescript/commit/6e6cbc239fe77350aec823136414723af0dc5095))
* **internal:** update lock file ([96be03d](https://github.com/CaseMark/casedev-typescript/commit/96be03dab3c306c5eef7e75f11a901a006e961d1))
* **internal:** upgrade babel, qs, js-yaml ([da15ea4](https://github.com/CaseMark/casedev-typescript/commit/da15ea4b6d61acdcb3e52367fcd2707665102a3b))
* **internal:** upgrade brace-expansion and @babel/helpers ([bf44145](https://github.com/CaseMark/casedev-typescript/commit/bf441450daf5552ea338640a956ee426ef4ce1ee))
* **internal:** upgrade eslint ([ca536a8](https://github.com/CaseMark/casedev-typescript/commit/ca536a8b619767e8b12bd6854c731401384ea354))
* **internal:** upgrade pnpm ([3441400](https://github.com/CaseMark/casedev-typescript/commit/344140014eae3be01f4bf0d9e6484d5344cde9f1))
* **internal:** upgrade pnpm version ([84239e3](https://github.com/CaseMark/casedev-typescript/commit/84239e3eba65a9371e5f1f30e4fff53e45970e8d))
* replace PR open Slack alert with CI failure alert ([0682f1b](https://github.com/CaseMark/casedev-typescript/commit/0682f1bffc40b281b7274826440a3d1072a08d5e))
* **test:** do not count install time for mock server timeout ([f494909](https://github.com/CaseMark/casedev-typescript/commit/f49490924562a6c2af431e5a5b5bfc577dd0cf5b))
* **tests:** bump steady to v0.19.4 ([acfde15](https://github.com/CaseMark/casedev-typescript/commit/acfde1504beaf6d29d587f1767930974ee38eadf))
* **tests:** bump steady to v0.19.5 ([8b43e19](https://github.com/CaseMark/casedev-typescript/commit/8b43e19b9e53f17ae0b1d59737a560b689686a24))
* trigger CI for auto-merge ([007c628](https://github.com/CaseMark/casedev-typescript/commit/007c62875b52f6bf9b5c649ec869a661d5693504))
* update mock server docs ([8c1f50d](https://github.com/CaseMark/casedev-typescript/commit/8c1f50dc7e9403cf55d2e592fcde88d30c683ab8))
* update SDK settings ([2525851](https://github.com/CaseMark/casedev-typescript/commit/2525851cf7616544657c1058dc59466818c379fb))


### Refactors

* **tests:** switch from prism to steady ([7d99ee3](https://github.com/CaseMark/casedev-typescript/commit/7d99ee3eb943954addc17216905837ab8b00cac9))

## 0.30.3 (2026-03-21)

Full Changelog: [v0.30.2...v0.30.3](https://github.com/CaseMark/casedev-typescript/compare/v0.30.2...v0.30.3)

### Chores

* **tests:** bump steady to v0.19.5 ([8b43e19](https://github.com/CaseMark/casedev-typescript/commit/8b43e19b9e53f17ae0b1d59737a560b689686a24))

## 0.30.2 (2026-03-21)

Full Changelog: [v0.30.1...v0.30.2](https://github.com/CaseMark/casedev-typescript/compare/v0.30.1...v0.30.2)

### Chores

* **tests:** bump steady to v0.19.4 ([acfde15](https://github.com/CaseMark/casedev-typescript/commit/acfde1504beaf6d29d587f1767930974ee38eadf))

## 0.30.1 (2026-03-20)

Full Changelog: [v0.30.0...v0.30.1](https://github.com/CaseMark/casedev-typescript/compare/v0.30.0...v0.30.1)

### Refactors

* **tests:** switch from prism to steady ([7d99ee3](https://github.com/CaseMark/casedev-typescript/commit/7d99ee3eb943954addc17216905837ab8b00cac9))

## 0.30.0 (2026-03-18)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/CaseMark/casedev-typescript/compare/v0.29.0...v0.30.0)

### Features

* **api:** api update ([55997fa](https://github.com/CaseMark/casedev-typescript/commit/55997fa626f5c9c236caae93437702f7e7c7ea20))

## 0.29.0 (2026-03-17)

Full Changelog: [v0.28.1...v0.29.0](https://github.com/CaseMark/casedev-typescript/compare/v0.28.1...v0.29.0)

### Features

* **api:** api update ([d152ec6](https://github.com/CaseMark/casedev-typescript/commit/d152ec6e870794660144642a2475e10f38bf55fe))

## 0.28.1 (2026-03-17)

Full Changelog: [v0.28.0...v0.28.1](https://github.com/CaseMark/casedev-typescript/compare/v0.28.0...v0.28.1)

### Chores

* **internal:** tweak CI branches ([29109b6](https://github.com/CaseMark/casedev-typescript/commit/29109b6eaa36ca250d71d040a09d3a5ec52c0525))

## 0.28.0 (2026-03-16)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/CaseMark/casedev-typescript/compare/v0.27.0...v0.28.0)

### Features

* **api:** api update ([155de5c](https://github.com/CaseMark/casedev-typescript/commit/155de5c59ea4d82379587555df87401d7823b151))

## 0.27.0 (2026-03-13)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/CaseMark/casedev-typescript/compare/v0.26.0...v0.27.0)

### Features

* **api:** api update ([72c305e](https://github.com/CaseMark/casedev-typescript/commit/72c305e70e58f3d1c6d2269437223d34430c02db))

## 0.26.0 (2026-03-13)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/CaseMark/casedev-typescript/compare/v0.25.0...v0.26.0)

### Features

* **api:** api update ([24af57a](https://github.com/CaseMark/casedev-typescript/commit/24af57a285fb86282498da8d35faa2404038327e))

## 0.25.0 (2026-03-12)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/CaseMark/casedev-typescript/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([fec2a94](https://github.com/CaseMark/casedev-typescript/commit/fec2a94ba8c1ed9bfbceb83fed32f2627aca00de))

## 0.24.0 (2026-03-11)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/CaseMark/casedev-typescript/compare/v0.23.0...v0.24.0)

### Features

* **api:** api update ([cac7847](https://github.com/CaseMark/casedev-typescript/commit/cac7847adef876c952f8b9070db65c4f571b99b8))

## 0.23.0 (2026-03-11)

Full Changelog: [v0.22.1...v0.23.0](https://github.com/CaseMark/casedev-typescript/compare/v0.22.1...v0.23.0)

### Features

* **api:** api update ([38ac767](https://github.com/CaseMark/casedev-typescript/commit/38ac767e557ea2c0c206fceab96807b8c9f110c5))

## 0.22.1 (2026-03-10)

Full Changelog: [v0.22.0...v0.22.1](https://github.com/CaseMark/casedev-typescript/compare/v0.22.0...v0.22.1)

### Chores

* **internal:** update dependencies to address dependabot vulnerabilities ([6e6cbc2](https://github.com/CaseMark/casedev-typescript/commit/6e6cbc239fe77350aec823136414723af0dc5095))

## 0.22.0 (2026-03-09)

Full Changelog: [v0.21.4...v0.22.0](https://github.com/CaseMark/casedev-typescript/compare/v0.21.4...v0.22.0)

### Features

* **api:** api update ([cf8d940](https://github.com/CaseMark/casedev-typescript/commit/cf8d940962070b1f94090e19c7a2bacdde07ca7b))

## 0.21.4 (2026-03-07)

Full Changelog: [v0.21.3...v0.21.4](https://github.com/CaseMark/casedev-typescript/compare/v0.21.3...v0.21.4)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([dbfb4d9](https://github.com/CaseMark/casedev-typescript/commit/dbfb4d9e12371aa131f065de6fe2e051f755f914))

## 0.21.3 (2026-03-07)

Full Changelog: [v0.21.2...v0.21.3](https://github.com/CaseMark/casedev-typescript/compare/v0.21.2...v0.21.3)

### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([ffb9737](https://github.com/CaseMark/casedev-typescript/commit/ffb973737ca68499087fd43178e899d2be162124))

## 0.21.2 (2026-03-07)

Full Changelog: [v0.21.1...v0.21.2](https://github.com/CaseMark/casedev-typescript/compare/v0.21.1...v0.21.2)

### Chores

* **test:** do not count install time for mock server timeout ([f494909](https://github.com/CaseMark/casedev-typescript/commit/f49490924562a6c2af431e5a5b5bfc577dd0cf5b))

## 0.21.1 (2026-03-07)

Full Changelog: [v0.21.0...v0.21.1](https://github.com/CaseMark/casedev-typescript/compare/v0.21.0...v0.21.1)

### Chores

* **internal:** codegen related update ([3ec4ffc](https://github.com/CaseMark/casedev-typescript/commit/3ec4ffc34bf3b6bf89d133abdeddc70b38535a36))

## 0.21.0 (2026-03-06)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/CaseMark/casedev-typescript/compare/v0.20.0...v0.21.0)

### Features

* **api:** api update ([7510f18](https://github.com/CaseMark/casedev-typescript/commit/7510f18eafe8d8c0af91671aaeec2f208223b361))

## 0.20.0 (2026-03-06)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/CaseMark/casedev-typescript/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([3d6e949](https://github.com/CaseMark/casedev-typescript/commit/3d6e9497ba6b40244bf5d948f9dc2e1c210be083))

## 0.19.0 (2026-03-05)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/CaseMark/casedev-typescript/compare/v0.18.0...v0.19.0)

### Features

* **api:** api update ([688b703](https://github.com/CaseMark/casedev-typescript/commit/688b7035dc38da04af7d232c970669e4ef383832))

## 0.18.0 (2026-03-05)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/CaseMark/casedev-typescript/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([b937238](https://github.com/CaseMark/casedev-typescript/commit/b9372389859f5624fb3648db1e0ab91850c62405))

## 0.17.0 (2026-03-04)

Full Changelog: [v0.16.1...v0.17.0](https://github.com/CaseMark/casedev-typescript/compare/v0.16.1...v0.17.0)

### Features

* **api:** api update ([9a154f9](https://github.com/CaseMark/casedev-typescript/commit/9a154f9dc2a3e0b3c9cec36fc835f1dd1130b3d8))

## 0.16.1 (2026-03-04)

Full Changelog: [v0.16.0...v0.16.1](https://github.com/CaseMark/casedev-typescript/compare/v0.16.0...v0.16.1)

### Chores

* **internal:** codegen related update ([ccd0f92](https://github.com/CaseMark/casedev-typescript/commit/ccd0f9207763908aba1162e4edba2691fa53ede7))

## 0.16.0 (2026-03-03)

Full Changelog: [v0.15.2...v0.16.0](https://github.com/CaseMark/casedev-typescript/compare/v0.15.2...v0.16.0)

### Features

* **api:** api update ([0a8ca76](https://github.com/CaseMark/casedev-typescript/commit/0a8ca76b156c61f2a6eb4305b2f59aaa56b4e8c1))

## 0.15.2 (2026-03-03)

Full Changelog: [v0.15.1...v0.15.2](https://github.com/CaseMark/casedev-typescript/compare/v0.15.1...v0.15.2)

### Chores

* update SDK settings ([2525851](https://github.com/CaseMark/casedev-typescript/commit/2525851cf7616544657c1058dc59466818c379fb))

## 0.15.1 (2026-03-03)

Full Changelog: [v0.15.0...v0.15.1](https://github.com/CaseMark/casedev-typescript/compare/v0.15.0...v0.15.1)

### Bug Fixes

* deduplicate CI Slack alerts at workflow level, not PR level ([#38](https://github.com/CaseMark/casedev-typescript/issues/38)) ([b54525e](https://github.com/CaseMark/casedev-typescript/commit/b54525e256daf14253137600ae4282e6847bb8f2))

## 0.15.0 (2026-03-03)

Full Changelog: [v0.14.1...v0.15.0](https://github.com/CaseMark/casedev-typescript/compare/v0.14.1...v0.15.0)

### Features

* **api:** api update ([b8e6b94](https://github.com/CaseMark/casedev-typescript/commit/b8e6b9486355312d12bbe250fea22038d0d1c392))

## 0.14.1 (2026-02-27)

Full Changelog: [v0.14.0...v0.14.1](https://github.com/CaseMark/casedev-typescript/compare/v0.14.0...v0.14.1)

### Chores

* **internal:** move stringifyQuery implementation to internal function ([603e0f9](https://github.com/CaseMark/casedev-typescript/commit/603e0f9fe5c53003fd94348ee69838b0a998270d))

## 0.14.0 (2026-02-26)

Full Changelog: [v0.13.6...v0.14.0](https://github.com/CaseMark/casedev-typescript/compare/v0.13.6...v0.14.0)

### Features

* **api:** api update ([cfa175f](https://github.com/CaseMark/casedev-typescript/commit/cfa175ff27ef5bc942689ce8fbb6c80d1678d914))

## 0.13.6 (2026-02-24)

Full Changelog: [v0.13.5...v0.13.6](https://github.com/CaseMark/casedev-typescript/compare/v0.13.5...v0.13.6)

### Bug Fixes

* prevent duplicate Slack alerts from release-please branches ([cc6658f](https://github.com/CaseMark/casedev-typescript/commit/cc6658f72b540ef69b4cbd75bf2a9bffeeeca486))

## 0.13.5 (2026-02-24)

Full Changelog: [v0.13.4...v0.13.5](https://github.com/CaseMark/casedev-typescript/compare/v0.13.4...v0.13.5)

### Bug Fixes

* **docs/contributing:** correct pnpm link command ([141e1fc](https://github.com/CaseMark/casedev-typescript/commit/141e1fcae4839099f47b1d1c18cdaed1dd4a96d5))

## 0.13.4 (2026-02-24)

Full Changelog: [v0.13.3...v0.13.4](https://github.com/CaseMark/casedev-typescript/compare/v0.13.3...v0.13.4)

### Chores

* **internal:** upgrade pnpm version ([84239e3](https://github.com/CaseMark/casedev-typescript/commit/84239e3eba65a9371e5f1f30e4fff53e45970e8d))

## 0.13.3 (2026-02-23)

Full Changelog: [v0.13.2...v0.13.3](https://github.com/CaseMark/casedev-typescript/compare/v0.13.2...v0.13.3)

### Bug Fixes

* only alert on CI failure for PRs targeting main ([2be5336](https://github.com/CaseMark/casedev-typescript/commit/2be5336692fdc335454988b5b3d6f494d11523d0))
* only alert Slack on CI failure for main branch ([e315a9f](https://github.com/CaseMark/casedev-typescript/commit/e315a9f7a5825c6b7ba3f9d3cdd5c3160a966c37))

## 0.13.2 (2026-02-23)

Full Changelog: [v0.13.1...v0.13.2](https://github.com/CaseMark/casedev-typescript/compare/v0.13.1...v0.13.2)

### Chores

* replace PR open Slack alert with CI failure alert ([0682f1b](https://github.com/CaseMark/casedev-typescript/commit/0682f1bffc40b281b7274826440a3d1072a08d5e))

## 0.13.1 (2026-02-22)

Full Changelog: [v0.13.0...v0.13.1](https://github.com/CaseMark/casedev-typescript/compare/v0.13.0...v0.13.1)

### Bug Fixes

* **internal:** skip tests that depend on mock server ([5d78912](https://github.com/CaseMark/casedev-typescript/commit/5d78912d48af0f4383d3799d017eaaa849daab25))

## 0.13.0 (2026-02-21)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/CaseMark/casedev-typescript/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([d3ab53b](https://github.com/CaseMark/casedev-typescript/commit/d3ab53b8494e0db3e97ee25a79a0b8cef84d38ad))

## 0.12.0 (2026-02-20)

Full Changelog: [v0.11.1...v0.12.0](https://github.com/CaseMark/casedev-typescript/compare/v0.11.1...v0.12.0)

### Features

* **api:** api update ([f6dd1a4](https://github.com/CaseMark/casedev-typescript/commit/f6dd1a4c8e459e48608c8905a39bbd0c6d2f2935))


### Chores

* **internal:** remove mock server code ([e8fd1a0](https://github.com/CaseMark/casedev-typescript/commit/e8fd1a084dc9d50146f6afb589a2699c012323c4))
* update mock server docs ([8c1f50d](https://github.com/CaseMark/casedev-typescript/commit/8c1f50dc7e9403cf55d2e592fcde88d30c683ab8))

## 0.11.1 (2026-02-20)

Full Changelog: [v0.11.0...v0.11.1](https://github.com/CaseMark/casedev-typescript/compare/v0.11.0...v0.11.1)

## 0.11.0 (2026-02-20)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/CaseMark/casedev-typescript/compare/v0.10.0...v0.11.0)

### Features

* **api:** api update ([a1131a8](https://github.com/CaseMark/casedev-typescript/commit/a1131a82b0dd89b0a3109aafdc5a4ab7c182b0e2))

## 0.10.0 (2026-02-19)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/CaseMark/casedev-typescript/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([6ed5391](https://github.com/CaseMark/casedev-typescript/commit/6ed53911e707f7f5a84bc8cef1083a14d5ef27e1))
* **api:** api update ([0f3e255](https://github.com/CaseMark/casedev-typescript/commit/0f3e255d0ba74c9374b89311a5d04e27b18e239f))
* **api:** api update ([98f1eee](https://github.com/CaseMark/casedev-typescript/commit/98f1eee2de69350536052ee9bf8b6b747d212e25))


### Chores

* **internal/client:** fix form-urlencoded requests ([d394155](https://github.com/CaseMark/casedev-typescript/commit/d3941553701b400e3d8b3360dbaf89fceec29cc6))

## 0.9.0 (2026-02-14)

Full Changelog: [v0.8.1...v0.9.0](https://github.com/CaseMark/casedev-typescript/compare/v0.8.1...v0.9.0)

### Features

* **api:** api update ([00f2943](https://github.com/CaseMark/casedev-typescript/commit/00f29435b9ce6b796ba0e4ff31c7857365b3d91d))

## 0.8.1 (2026-02-14)

Full Changelog: [v0.8.0...v0.8.1](https://github.com/CaseMark/casedev-typescript/compare/v0.8.0...v0.8.1)

### Bug Fixes

* resolve CI failure in smoke test integration ([e2589df](https://github.com/CaseMark/casedev-typescript/commit/e2589df82f86373bb45cfdd5bc3ee53295513639))

## 0.8.0 (2026-02-13)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/CaseMark/casedev-typescript/compare/v0.7.0...v0.8.0)

### Features

* **api:** api update ([bab1d8b](https://github.com/CaseMark/casedev-typescript/commit/bab1d8bca4f50b5574cfb9014c308b2e3a40097e))

## 0.7.0 (2026-02-13)

Full Changelog: [v0.6.1...v0.7.0](https://github.com/CaseMark/casedev-typescript/compare/v0.6.1...v0.7.0)

### Features

* **api:** api update ([4661ee0](https://github.com/CaseMark/casedev-typescript/commit/4661ee0adf15be7c03b053480333ed8e26aa5707))
* **api:** api update ([398136f](https://github.com/CaseMark/casedev-typescript/commit/398136f96c2e1a58dee78b0d40d51224e2563348))
* **api:** api update ([2e9a09e](https://github.com/CaseMark/casedev-typescript/commit/2e9a09e9c1982b1ec5a2c7fba674c0f86ecb5799))


### Chores

* **internal:** avoid type checking errors with ts-reset ([1b0334f](https://github.com/CaseMark/casedev-typescript/commit/1b0334fe58796f503ef34a4c631a4908e23b3662))

## 0.6.1 (2026-02-10)

Full Changelog: [v0.6.0...v0.6.1](https://github.com/CaseMark/casedev-typescript/compare/v0.6.0...v0.6.1)

## 0.6.0 (2026-02-10)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/CaseMark/casedev-typescript/compare/v0.5.0...v0.6.0)

### Features

* **api:** api update ([427eee7](https://github.com/CaseMark/casedev-typescript/commit/427eee7ee11d9cadddae8609731e50b5d1a2966b))

## 0.5.0 (2026-02-06)

Full Changelog: [v0.4.1...v0.5.0](https://github.com/CaseMark/casedev-typescript/compare/v0.4.1...v0.5.0)

### Features

* **api:** api update ([32999e3](https://github.com/CaseMark/casedev-typescript/commit/32999e34256bb253296dddb33150a19f66da5f26))


### Bug Fixes

* **client:** avoid removing abort listener too early ([3fd8828](https://github.com/CaseMark/casedev-typescript/commit/3fd88281cdaf9eb0e0c0bbad7fd11c8c7abc89df))


### Chores

* **internal:** upgrade pnpm ([9d25105](https://github.com/CaseMark/casedev-typescript/commit/9d2510596364780b8c86e205faa3dc7ff8b3f9fe))

## 0.4.1 (2026-02-05)

Full Changelog: [v0.4.0...v0.4.1](https://github.com/CaseMark/casedev-typescript/compare/v0.4.0...v0.4.1)

### Chores

* **client:** restructure abort controller binding ([4216280](https://github.com/CaseMark/casedev-typescript/commit/4216280f0b000dfe5131cd7696fccd09f21000f3))

## 0.4.0 (2026-02-04)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/CaseMark/casedev-typescript/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([185f392](https://github.com/CaseMark/casedev-typescript/commit/185f39222e6fd49baf3c399b499b950f8149f9ed))
* **api:** api update ([61d91e5](https://github.com/CaseMark/casedev-typescript/commit/61d91e51559ce11549443efa5e1f6ebd62ca790b))
* **api:** api update ([35e147b](https://github.com/CaseMark/casedev-typescript/commit/35e147bb52d14c7a7bea0bf7f1eb7825d9d9c1ae))
* **api:** api update ([d8a5b81](https://github.com/CaseMark/casedev-typescript/commit/d8a5b81de9d55b74d07900fec56aae690e5c13b6))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([2901c71](https://github.com/CaseMark/casedev-typescript/commit/2901c71efac3cd4e23b05505ee71274e7ad7b73e))


### Chores

* **client:** do not parse responses with empty content-length ([aa42e51](https://github.com/CaseMark/casedev-typescript/commit/aa42e51add6e570f993323a5d72bd2c52c4601a3))

## 0.3.0 (2026-01-31)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/CaseMark/casedev-typescript/compare/v0.2.0...v0.3.0)

### Features

* **api:** api update ([22deaf1](https://github.com/CaseMark/casedev-typescript/commit/22deaf1708a45b0161ac9b33225c1cc495b3d2c6))
* **api:** api update ([591fd23](https://github.com/CaseMark/casedev-typescript/commit/591fd23db082c1c78ddeed86121288e615b44878))
* **api:** api update ([3cb6765](https://github.com/CaseMark/casedev-typescript/commit/3cb6765b6bfaa6e60a5353995d88ddcdf71dc218))
* **api:** api update ([06b6411](https://github.com/CaseMark/casedev-typescript/commit/06b64113f8b15c887c6d6f2fe14939c80559fd8b))
* **api:** api update ([52d236b](https://github.com/CaseMark/casedev-typescript/commit/52d236bdfa914c6196f0f2af3f90841a0b9266ed))

## 0.2.0 (2026-01-24)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/CaseMark/casedev-typescript/compare/v0.1.0...v0.2.0)

### Features

* **api:** api update ([8c23f50](https://github.com/CaseMark/casedev-typescript/commit/8c23f50c5925cad78b5091240553577af14cf8fc))
* **api:** api update ([da5bc2e](https://github.com/CaseMark/casedev-typescript/commit/da5bc2e180c6b72ec15528e862c833126f4cff84))
* **api:** api update ([13babda](https://github.com/CaseMark/casedev-typescript/commit/13babdae313bb7d96558ba75c4b4183a8a74d5d0))
* **api:** api update ([7af3561](https://github.com/CaseMark/casedev-typescript/commit/7af3561c15bdbe7a43a9d1a5777e100845726aa0))
* **api:** api update ([5460ee7](https://github.com/CaseMark/casedev-typescript/commit/5460ee7e5d5d65602db8a4f936dc464a6938b63e))
* **api:** api update ([15b9189](https://github.com/CaseMark/casedev-typescript/commit/15b9189112fb5f9cac47eceda82110bb7fd5d3d6))
* **api:** api update ([0718eb9](https://github.com/CaseMark/casedev-typescript/commit/0718eb99bc843720e3d37187961df07910b0830c))
* **api:** api update ([59cde99](https://github.com/CaseMark/casedev-typescript/commit/59cde99ad4878a56ae0c0e4bbba2300042949e9f))
* **api:** api update ([b0d16ac](https://github.com/CaseMark/casedev-typescript/commit/b0d16acb70aaf6067da77188e2199486e57191c2))
* **api:** api update ([bbf8eec](https://github.com/CaseMark/casedev-typescript/commit/bbf8eec0cf685ed5ed4ec9aa006ae90a4bd98f7f))
* **api:** api update ([121971c](https://github.com/CaseMark/casedev-typescript/commit/121971c961a7b1084c0165d4102624f52f7eb57e))
* **api:** api update ([19e67b0](https://github.com/CaseMark/casedev-typescript/commit/19e67b0fac507a867c96288726c157d542e011dc))
* **api:** api update ([a4c3f18](https://github.com/CaseMark/casedev-typescript/commit/a4c3f18e3e2f52b6e69eb55ea7aaccb46b57503a))
* **api:** api update ([c148812](https://github.com/CaseMark/casedev-typescript/commit/c14881228d7ef188b9f6e1783f338a48cd6c5371))
* **api:** api update ([e16b70d](https://github.com/CaseMark/casedev-typescript/commit/e16b70d5892e94f0d52020d99c4295c2667f7924))


### Chores

* break long lines in snippets into multiline ([9ba7722](https://github.com/CaseMark/casedev-typescript/commit/9ba77224492425a97ccbdbff8b5111d2cd0f1e70))
* **ci:** upgrade `actions/github-script` ([b1ed06e](https://github.com/CaseMark/casedev-typescript/commit/b1ed06eb11ce6cb8a5afd2c51fb4321ce244cc9b))
* **internal:** update `actions/checkout` version ([cd9b703](https://github.com/CaseMark/casedev-typescript/commit/cd9b7036f39e15baea2db156120d25e4fb80d6d7))
* **internal:** update lock file ([1d33b2e](https://github.com/CaseMark/casedev-typescript/commit/1d33b2ed275d6e90a0641a2d8dd015f950da0c61))
* **internal:** upgrade babel, qs, js-yaml ([3676f59](https://github.com/CaseMark/casedev-typescript/commit/3676f59c5027e19df31fa0066fadbe77733054c1))
* **internal:** upgrade brace-expansion and @babel/helpers ([e92dac7](https://github.com/CaseMark/casedev-typescript/commit/e92dac7ff010512b89cf899a7315753713670286))

## 0.1.0 (2025-12-08)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/CaseMark/casedev-typescript/compare/v0.0.1...v0.1.0)

### Features

* **api:** api update ([cada234](https://github.com/CaseMark/casedev-typescript/commit/cada234dd08bd3c918f8cb1a0dc7104b2c8731e4))
* **api:** api update ([b6b88e0](https://github.com/CaseMark/casedev-typescript/commit/b6b88e05ef4ab7992ea8f8a90cfdc257c556002a))
* **api:** api update ([2f1d0e1](https://github.com/CaseMark/casedev-typescript/commit/2f1d0e1a337ca74a45a770c73d1d067ad472f62d))
* **api:** api update ([e5d4745](https://github.com/CaseMark/casedev-typescript/commit/e5d474570893acb3f2f80fbd9824554bd3a69883))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([c3f0077](https://github.com/CaseMark/casedev-typescript/commit/c3f00776bea380dea37c24d8865ead355c39e4e4))
* **mcp:** return correct lines on typescript errors ([0d4439c](https://github.com/CaseMark/casedev-typescript/commit/0d4439cd023f725315dd5ad0f2c124e85384ff32))


### Chores

* **client:** fix logger property type ([3ea8a3a](https://github.com/CaseMark/casedev-typescript/commit/3ea8a3a847e43624c25bd3d4a515b5b9fef5c872))
* **internal:** codegen related update ([22281b5](https://github.com/CaseMark/casedev-typescript/commit/22281b5d317f625980150c467dc04ca6fa8d8e85))
* **internal:** codegen related update ([86e3cf6](https://github.com/CaseMark/casedev-typescript/commit/86e3cf6fb5a87915c8ab00ecdea03ce33294f605))
* **internal:** configure pnpm minimumReleaseAge to 1 day ([2c04d1d](https://github.com/CaseMark/casedev-typescript/commit/2c04d1dc612c3f0fb5f30dfb978e5e37c20bcc1e))
* **internal:** upgrade eslint ([ca536a8](https://github.com/CaseMark/casedev-typescript/commit/ca536a8b619767e8b12bd6854c731401384ea354))
