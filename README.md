# BOILERPLATE VITE + TYPESCRIPT

> 📚 Documentation index is in [`docs/`](docs/README.md). Coding rules, Claude Code skills, and hooks are listed in [`docs/ai-assisted.md`](docs/ai-assisted.md). Feature specs (Spec-Driven Development) are in [`docs/specs/`](docs/specs/README.md), and the shared general spec (BE, FE, mobile) is in [`docs/general-specs/`](docs/general-specs/README.md).

## Variants

| Branch   | Variant                                                                                     |
| -------- | ------------------------------------------------------------------------------------------- |
| `master` | **Standalone** React app: own login page, routes at `/`, no Module Federation (this branch) |
| `mfe`    | **Micro-frontend**: exposed through Module Federation and loaded by the GX ONE base app     |

Repository URL and branches are recorded in [`docs/ai-assisted.md`](docs/ai-assisted.md#sumber-boilerplate) (_Sumber Boilerplate_).

## Node Version

Node **22.12 or newer** (required by Vite 8; see `engines` in `package.json`).

## Use NVM - Change Node Version

The version is pinned in `.nvmrc`:

```bash
  nvm use
```

## Installation

**Step 0** — Create the project from the boilerplate (clean git history)

The new service repo starts with **one** commit instead of the boilerplate history. Only file contents are taken from the boilerplate; updates later come through `/sync-boilerplate` using the recorded boilerplate version.

```bash
git clone --depth 1 -b master https://github.com/RioBoy/vite-frontend-ts.git gxone-fe-<service>-management
cd gxone-fe-<service>-management
git rev-parse --short HEAD > .boilerplate-version   # record the boilerplate version BEFORE removing .git
rm -rf .git
git init -b master
git remote add origin <service-repo-url>
git remote add boilerplate https://github.com/RioBoy/vite-frontend-ts.git
```

Then ask the AI assistant to _"initialize this project"_ (see the 🤖 note below). It reads `.boilerplate-version`, records it in `docs/specs/000-project/bootstrap.md`, and removes the file. Make the first commit after initialization: `chore: initialize <service> from boilerplate <hash>`.

**Step 1** — Set environment values that are not committed

Secrets are not stored in `.env*`. Put them in `.env.local` (all modes) or `.env.<mode>.local`, which are ignored by git:

```dotenv
VITE_GOOGLE_API_KEY=<your-key>
```

**Step 2** — Install all dependencies

```bash
  npm install
```

Building Production

```bash
  npm run build
```

or

```bash
  npm run build:production
```

Building Staging

```bash
  npm run build:staging
```

Building Development

```bash
  npm run build:development
```

## Service Naming Convention

This boilerplate uses **customer** as an example service name. The service name is used as the namespace for the theme and `localStorage` keys, so the word `customer` in the following files **must be replaced** with the name of the service you're currently working on (e.g. `sales`, `customer-support`, `business` etc).

**1. `.env`** — theme mode (`VITE_ROUTE_APP` stays empty in the standalone variant)

```dotenv
VITE_STYLE_THEME_MODE=customer
VITE_ROUTE_APP=
```

**2. SCSS file — theme attribute & wrapper name** (`src/asset/theme/theme-config.scss`)

```scss
$theme-attribute-name: 'data-bs-theme-customer';
$theme-main-wrapper: 'customer';
```

**3. SCSS file — class wrapper style** (`src/asset/theme/theme-config.scss`)

```scss
.customer {
    // Config Svg
    @include configSvg.svgStyle;

    // Config Color Status
    @include colorStatus.semanticColor;

    // Custom Style Here
    .nested-menu {
        .nestable-item-name {
            .label-menu::before {
                content: url('../image/icon/drag.svg');
            }
        }
    }

    // Config Date Picker
    @import './custom/datepicker-dev.custom';
}
```

**4. SCSS file — Ant Design CSS variable override** (`src/asset/theme/custom/_tree-select.custom.scss`)

```scss
// customer is the name of the service
// if used in another service, replace it with
// example -> [service_name]-antd.ant-tree-select-css-var
// also, change the dark-mode config -> :root[data-bs-theme-[service_name]='dark']

.customer-antd.ant-tree-select-css-var {
    --ant-tree-select-node-hover-bg: var(--bs-gray-100);
    --ant-select-internal_fixed_item_margin: 5px;
}

:root[data-bs-theme-customer='dark'] {
    .customer-antd.ant-tree-select-css-var {
        --ant-tree-select-node-hover-bg: var(--bs-gray-100);
        --ant-tree-select-node-hover-color: #fff;
    }
}
```

**5. `.env.development` & `.env.staging`** — service domain

```dotenv
DOMAIN=https://customer.gxone.globalxtreme-dev.net
```

**6. `package.json`** — package name (and dev port if your service uses a different one)

```json
"name": "gxone-fe-customer",
"dev": "vite --port 7000",
```

**7. `index.html`** — page title

```html
<title>GX ONE - Customer Management</title>
```

**8. `README.md`** — replace the title `# BOILERPLATE VITE + TYPESCRIPT` with the service name

**9. `CLAUDE.md`** — opening description and dev port in _Commands_

**10. `docs/general-specs/customer-general-spec.md`** — rename the file to `<service>-general-spec.md` and fill the title with the display name

> 💡 **Tip**: Use your editor's _Find & Replace_ feature (e.g. `Ctrl/Cmd + Shift + F` in VS Code) to search for every occurrence of the word `customer`, but **replace it per location listed above**, not all at once. Some occurrences are domain data, not the service name (e.g. `customerUUID` and `VITE_LINK_REDIRECT_CUSTOMER` in `src/page/example/`), and the docs in `.claude/` and `docs/` mention `customer` as the example name.

> 🤖 **AI-assisted**: ask the AI assistant to _"initialize this project"_. It runs the [`init-service`](.claude/skills/init-service/SKILL.md) skill: asks for the service name and runs the checklist in [`docs/specs/000-project/bootstrap.md`](docs/specs/000-project/bootstrap.md), which follows this section and _Installation_. See [`docs/specs/README.md`](docs/specs/README.md) for the Spec-Driven Development workflow.

## Demo On Development

1. Start development server

```bash
  npm run dev
```

2. Open `http://localhost:7000/login` and sign in, or set `localStorage` key `ls_token` with an auth token

## Domain + Path URL

Locale: <br>
http://localhost:7000
