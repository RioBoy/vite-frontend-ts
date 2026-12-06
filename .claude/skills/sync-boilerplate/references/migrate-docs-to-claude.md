# Migrasi dari Struktur Lama

Project yang di-clone sebelum restrukturisasi menyimpan aturan di `docs/` dan spec di `specs/` (root). Jalankan sekali, sebelum langkah 4 di `SKILL.md`, dengan working tree bersih:

| Struktur lama                                                                        | Struktur baru                                                                                  |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `specs/**`                                                                           | `docs/specs/**`                                                                                |
| `docs/coding-standard.md`, `docs/folder-structure.md`, `docs/api-state-data-flow.md` | `.claude/skills/gx-coding/references/` (nama file sama)                                        |
| `docs/component-guide.md`                                                            | `.claude/skills/gx-coding/references/` (`page`, `tab`, `component`, `modal-offcanvas`, `form`) |
| `docs/component-catalog.md`                                                          | `.claude/skills/gx-coding/references/catalog.md`                                               |
| -                                                                                    | `docs/general-specs/` (baru)                                                                   |

1. **Tampilkan rencana ke user** (tabel di atas beserta file project yang terdampak) dan tunggu persetujuan.
2. Pindahkan spec milik project: `git mv specs docs/specs`. Isi `000-project/` dan `NNN-*/` tidak diubah selain path di dalamnya.
3. Cek apakah project pernah mengubah rule lama: `git diff <versi> HEAD -- docs/coding-standard.md docs/folder-structure.md docs/api-state-data-flow.md docs/component-guide.md`. Jika ada perubahan khusus project, catat dan tampilkan ke user untuk di-merge ke file rule baru.
4. Ambil `.claude/rules/**`, `.claude/skills/**`, `.claude/hooks/**`, `.claude/settings.json`, `docs/general-specs/README.md`, dan `docs/specs/README.md` dari boilerplate (`git checkout boilerplate/feature/ai-assisted -- <path>`).
5. Merge `docs/component-catalog.md` lama ke `.claude/skills/gx-coding/references/catalog.md` (kategori C: pertahankan komponen yang ditambahkan project), lalu hapus file lama.
6. Hapus rule lama di `docs/` (`git rm`) setelah perubahan khusus project dari langkah 3 sudah di-merge. Dokumen domain di `docs/` **tidak** dihapus.
7. Buat `docs/general-specs/<service>-general-spec.md` dari `customer-general-spec.md` boilerplate (isi judul dengan nama tampilan), lalu tanyakan ke user apakah general spec sudah tersedia untuk ditempel.
8. Perbarui path lama di file milik project (`docs/specs/000-project/**`, `docs/specs/NNN-*/**`, dokumen domain, `CLAUDE.md`, `README.md`): `specs/` → `docs/specs/`, `docs/<rule>.md` → `.claude/skills/gx-coding/references/...`. Verifikasi dengan grep sampai tidak ada path lama.
9. Lanjutkan langkah 4–7 di `SKILL.md` untuk file lain.
