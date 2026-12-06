# Migrasi Rule ke Skill `gx-coding`

Sebelumnya semua aturan ada di `.claude/rules/` (dimuat otomatis per path). Sekarang hanya `.claude/rules/core.md` yang selalu dimuat; detailnya menjadi reference skill `.claude/skills/gx-coding/`. Jalankan sekali, sebelum langkah 4 di `SKILL.md`, dengan working tree bersih:

| Lama                                                                                | Baru                                                                |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `.claude/rules/coding-standard.md`, `folder-structure.md`, `api-state-data-flow.md` | `.claude/skills/gx-coding/references/` (nama file sama)             |
| `.claude/rules/component/*.md`                                                      | `.claude/skills/gx-coding/references/` (nama file sama)             |
| -                                                                                   | `.claude/rules/core.md`, `.claude/skills/gx-coding/SKILL.md` (baru) |

1. **Tampilkan rencana ke user** (tabel di atas beserta file project yang terdampak) dan tunggu persetujuan.
2. Cek perubahan khusus project pada rule lama: `git diff <versi> HEAD -- .claude/rules`. Catat dan tampilkan ke user untuk di-merge ke reference baru.
3. Ambil `.claude/rules/core.md` dan `.claude/skills/gx-coding/**` dari boilerplate (`git checkout boilerplate/feature/ai-assisted -- <path>`).
4. Merge `.claude/rules/component/catalog.md` lama ke `.claude/skills/gx-coding/references/catalog.md` (kategori C), juga perubahan khusus project dari langkah 2.
5. Hapus rule lama (`git rm .claude/rules/coding-standard.md .claude/rules/folder-structure.md .claude/rules/api-state-data-flow.md .claude/rules/component/`). Rule tambahan buatan project di `.claude/rules/` **tidak** dihapus; tanyakan ke user apakah dipindah ke reference skill.
6. Perbarui path lama di file milik project (`docs/specs/000-project/**`, `docs/specs/NNN-*/**`, dokumen domain, `CLAUDE.md`): `.claude/rules/component/<file>` dan `.claude/rules/<file>` → `.claude/skills/gx-coding/references/<file>`. Verifikasi dengan grep sampai tidak ada path lama.
7. Lanjutkan langkah 4–7 di `SKILL.md` untuk file lain.
