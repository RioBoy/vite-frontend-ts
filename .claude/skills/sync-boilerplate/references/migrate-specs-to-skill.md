# Migrasi Specs ke Skill `sdd`, `init-service`, `sync-boilerplate`

Sebelumnya prosedur SDD, inisialisasi, dan sinkron ada di `docs/specs/README.md`, prinsip di `docs/specs/constitution.md`, dan template di `docs/specs/_template/`. Sekarang semuanya menjadi skill; `docs/specs/` hanya berisi spec milik project. Jalankan sekali, sebelum langkah 4 di `SKILL.md`, dengan working tree bersih.

| Lama                                                                | Baru                                                              |
| ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `docs/specs/constitution.md`                                        | `.claude/skills/sdd/references/principles.md` (nomor bagian sama) |
| `docs/specs/_template/feature/`, `change.md`, `pattern/`, `docs/`   | `.claude/skills/sdd/templates/` (struktur sama)                   |
| `docs/specs/_template/project/product.md`, `architecture.md`        | `.claude/skills/sdd/templates/project/`                           |
| `docs/specs/_template/project/bootstrap.md`                         | `.claude/skills/init-service/templates/bootstrap.md`              |
| `docs/specs/README.md` bagian Langkah 0                             | Skill `init-service`                                              |
| `docs/specs/README.md` bagian Alur, Status, Konvensi, Contoh Prompt | Skill `sdd`                                                       |
| `docs/specs/README.md` bagian Sinkron dan Migrasi                   | Skill `sync-boilerplate`                                          |
| -                                                                   | `.claude/hooks/sdd-gate.mjs` + `.claude/settings.json` (baru)     |

1. **Tampilkan rencana ke user** (tabel di atas beserta file project yang terdampak) dan tunggu persetujuan.
2. Cek perubahan khusus project pada file lama: `git diff <versi> HEAD -- docs/specs/constitution.md docs/specs/_template docs/specs/README.md`. Catat dan tampilkan ke user untuk di-merge ke file baru.
3. Ambil dari boilerplate: `.claude/skills/sdd`, `.claude/skills/init-service`, `.claude/skills/sync-boilerplate`, `.claude/hooks`, `.claude/settings.json`, `docs/specs/README.md` (`git checkout boilerplate/feature/ai-assisted -- <path>`). Jika project sudah punya `.claude/settings.json`, merge blok `hooks`, jangan timpa.
4. Merge perubahan khusus project dari langkah 2.
5. Hapus file lama: `git rm -r docs/specs/constitution.md docs/specs/_template`. Spec milik project (`000-project/`, `NNN-*/`) **tidak** dihapus.
6. Perbarui path lama di file milik project (`docs/specs/000-project/**`, `docs/specs/NNN-*/**`, dokumen domain, `CLAUDE.md`):

    - `docs/specs/constitution.md` → `.claude/skills/sdd/references/principles.md`
    - `docs/specs/_template/project/bootstrap.md` → `.claude/skills/init-service/templates/bootstrap.md`
    - `docs/specs/_template/` lainnya → `.claude/skills/sdd/templates/`
    - `docs/specs/README.md` bagian Langkah 0 / Sinkron → skill `init-service` / `sync-boilerplate`

    Verifikasi dengan grep sampai tidak ada path lama.

7. Cek hook: `git branch --show-current` harus berpola `feature/<scope>` saat mengerjakan fitur; sebutkan ke user bahwa Edit/Write di `src/` tanpa plan `Approved` akan meminta konfirmasi.
8. Lanjutkan langkah 4–7 di `SKILL.md`.
