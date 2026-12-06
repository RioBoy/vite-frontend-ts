<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/index.json. Jangan edit manual. -->

# Indeks Komponen

Semua 159 komponen boilerplate GX ONE. Cari nama komponen di sini dulu, lalu baca detailnya di `components/<kategori>.md`.

-   **Tingkat:** A = visual; B = butuh API, store, atau layanan luar; C = struktural (layout, wrapper); C\* = struktural yang dipratinjau.
-   **Status:** `aktif` = pakai untuk kode baru; `lama` = jangan dipakai di kode baru; `diganti` = pakai penggantinya.
-   **File:** relatif terhadap `src/` projek (import lewat `@/`, mis. `@/component/general/Button`).

## form → [components/form.md](components/form.md)

| Komponen                   | Tingkat | Status | File                                          | Catatan                                                                                                     |
| -------------------------- | ------- | ------ | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `FormCheckbox`             | A       | aktif  | `component/form/FormCheckbox.tsx`             | -                                                                                                           |
| `FormCheckboxMulti`        | A       | aktif  | `component/form/FormCheckboxMulti.tsx`        | -                                                                                                           |
| `FormInput`                | A       | aktif  | `component/form/FormInput.tsx`                | -                                                                                                           |
| `FormInputCurrency`        | A       | aktif  | `component/form/FormInputCurrency.tsx`        | -                                                                                                           |
| `FormInputDatePicker`      | A       | aktif  | `component/form/FormInputDatePicker.tsx`      | -                                                                                                           |
| `FormInputDateRangePicker` | A       | aktif  | `component/form/FormInputDateRangePicker.tsx` | -                                                                                                           |
| `FormInputPassword`        | A       | aktif  | `component/form/FormInputPassword.tsx`        | -                                                                                                           |
| `FormInputPhoneNumber`     | A       | aktif  | `component/form/InputPhoneNumber.tsx`         | -                                                                                                           |
| `FormInputTimePicker`      | A       | aktif  | `component/form/FormInputTimePicker.tsx`      | -                                                                                                           |
| `FormRadioButton`          | A       | aktif  | `component/form/FormRadioButton.tsx`          | -                                                                                                           |
| `FormRadioButtonMulti`     | A       | aktif  | `component/form/FormRadioButtonMulti.tsx`     | -                                                                                                           |
| `FormSelectOption`         | A       | aktif  | `component/form/FormSelectOption.tsx`         | -                                                                                                           |
| `FormTextArea`             | A       | aktif  | `component/form/FormTextArea.tsx`             | -                                                                                                           |
| `FormUploadFile`           | A       | aktif  | `component/form/FormUploadFile.tsx`           | -                                                                                                           |
| `GeneralRowForm`           | A       | aktif  | `component/form/GeneralRowForm.tsx`           | -                                                                                                           |
| `InputPhoneNumber`         | A       | aktif  | `component/form/InputPhoneNumber.tsx`         | Tidak dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan |
| `LabelForm`                | A       | aktif  | `component/form/LabelForm.tsx`                | -                                                                                                           |
| `RowForm`                  | A       | aktif  | `component/form/RowForm.tsx`                  | -                                                                                                           |
| `SelectOption`             | A       | aktif  | `component/form/SelectOption.tsx`             | -                                                                                                           |
| `SelectTreeOption`         | A       | aktif  | `component/form/SelectTreeOption.tsx`         | -                                                                                                           |
| `TextEditor`               | A       | aktif  | `component/form/TextEditor.tsx`               | -                                                                                                           |

## general → [components/general.md](components/general.md)

| Komponen                | Tingkat | Status | File                                          | Catatan                                                                                                     |
| ----------------------- | ------- | ------ | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `HyperLink`             | A       | aktif  | `component/_customDev/HyperLink.tsx`          | -                                                                                                           |
| `LocalHyperLink`        | A       | aktif  | `component/_customDev/HyperLink.tsx`          | -                                                                                                           |
| `PreviewFileLink`       | A       | aktif  | `component/_customDev/PreviewFileLink.tsx`    | -                                                                                                           |
| `AccordionItem`         | A       | aktif  | `component/general/Accordion.tsx`             | -                                                                                                           |
| `AccordionWrapper`      | A       | aktif  | `component/general/Accordion.tsx`             | -                                                                                                           |
| `AdvanceSearch`         | B       | aktif  | `component/general/AdvanceSearch.tsx`         | Akan diganti FilterBar + Chip + DateRangeFilter setelah port UI Refresh ke boilerplate                      |
| `AvatarCardBox`         | A       | aktif  | `component/general/Avatar.tsx`                | -                                                                                                           |
| `AvatarCardBoxNoImage`  | A       | aktif  | `component/general/Avatar.tsx`                | -                                                                                                           |
| `AvatarCardCircle`      | A       | aktif  | `component/general/Avatar.tsx`                | -                                                                                                           |
| `AvatarInTable`         | A       | aktif  | `component/general/Avatar.tsx`                | -                                                                                                           |
| `BadgeActiveOrInactive` | A       | aktif  | `component/general/Badge.tsx`                 | -                                                                                                           |
| `BadgeRequired`         | A       | lama   | `component/general/TextDefault.tsx`           | Tidak dipakai di projek mana pun (inventaris 2026-11-29)                                                    |
| `BadgeStatusGeneral`    | A       | aktif  | `component/general/Badge.tsx`                 | -                                                                                                           |
| `BadgeYesOrNo`          | A       | aktif  | `component/general/Badge.tsx`                 | -                                                                                                           |
| `BtnBase`               | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleCancel`       | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleDetail`       | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleEdit`         | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCirclePrint`        | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleRemove`       | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleSend`         | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnCircleVoid`         | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnDanger`             | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnInfo`               | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnPrimary`            | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `BtnTooltip`            | A       | aktif  | `component/general/Button.tsx`                | -                                                                                                           |
| `ContentTitle`          | A       | lama   | `component/general/TextDefault.tsx`           | Tidak dipakai di projek mana pun (inventaris 2026-11-29); nama sama dengan ContentTitle di TitleGeneral.tsx |
| `ContentTitle`          | A       | lama   | `component/general/TitleGeneral.tsx`          | Tidak dipakai di projek mana pun (inventaris 2026-11-29); nama sama dengan ContentTitle di TextDefault.tsx  |
| `DropdownBtnInfo`       | A       | aktif  | `component/general/Dropdown.tsx`              | -                                                                                                           |
| `DropdownBtnPrimary`    | A       | aktif  | `component/general/Dropdown.tsx`              | -                                                                                                           |
| `FooterBranding`        | A       | aktif  | `component/general/FooterBranding.tsx`        | -                                                                                                           |
| `FooterSubmit`          | A       | aktif  | `component/general/FooterSubmit.tsx`          | -                                                                                                           |
| `HorizontalDataPreview` | A       | aktif  | `component/general/HorizontalDataPreview.tsx` | -                                                                                                           |
| `HoverZoom`             | A       | aktif  | `component/general/HoverZoom.tsx`             | -                                                                                                           |
| `IconBtnCopy`           | A       | aktif  | `component/general/IconButton.tsx`            | -                                                                                                           |
| `IconButtonArrowRight`  | A       | lama   | `component/general/IconButton.tsx`            | Tidak dipakai di projek mana pun (inventaris 2026-11-29)                                                    |
| `IconButtonEdit`        | A       | aktif  | `component/general/IconButton.tsx`            | -                                                                                                           |
| `IconButtonRemove`      | A       | aktif  | `component/general/IconButton.tsx`            | -                                                                                                           |
| `Loading`               | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `LoadMore`              | A       | aktif  | `component/general/LoadMore.tsx`              | -                                                                                                           |
| `MenuIconDropDown`      | A       | aktif  | `component/general/Dropdown.tsx`              | -                                                                                                           |
| `NavBreadcrumb`         | A       | aktif  | `component/general/NavBreadcrumb.tsx`         | -                                                                                                           |
| `NotAvailable`          | A       | aktif  | `component/general/TextDefault.tsx`           | Akan diganti EmptyState setelah port UI Refresh ke boilerplate                                              |
| `NotAvailableInTable`   | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `NotAvailableWithLink`  | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `PageTitle`             | A       | aktif  | `component/general/PageTitle.tsx`             | -                                                                                                           |
| `Pagination`            | A       | aktif  | `component/general/Pagination.tsx`            | -                                                                                                           |
| `TabTitle`              | A       | aktif  | `component/general/TitleGeneral.tsx`          | -                                                                                                           |
| `TblLineFirst`          | A       | aktif  | `component/general/TablePartial.tsx`          | -                                                                                                           |
| `TblLineFirstPrimary`   | A       | aktif  | `component/general/TablePartial.tsx`          | -                                                                                                           |
| `TblLineSecond`         | A       | aktif  | `component/general/TablePartial.tsx`          | -                                                                                                           |
| `TblPointData`          | A       | aktif  | `component/general/TablePartial.tsx`          | -                                                                                                           |
| `TextIconLoading`       | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `TextInTable`           | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `TextMoreLess`          | A       | aktif  | `component/general/TextMoreLess.tsx`          | -                                                                                                           |
| `TextOnTable`           | A       | aktif  | `component/general/TablePartial.tsx`          | -                                                                                                           |
| `TextRequired`          | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `TextTrueOrFalse`       | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `TextWithLabel`         | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `TitleOfTab`            | A       | aktif  | `component/general/TextDefault.tsx`           | -                                                                                                           |
| `VerticalDataPreview`   | A       | aktif  | `component/general/VerticalDataPreview.tsx`   | -                                                                                                           |

## card → [components/card.md](components/card.md)

| Komponen            | Tingkat | Status | File                                  | Catatan                                                                                  |
| ------------------- | ------- | ------ | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| `Card`              | A       | aktif  | `component/card/Card.tsx`             | -                                                                                        |
| `CardCount`         | A       | aktif  | `component/card/CardCount.tsx`        | -                                                                                        |
| `CardListData`      | A       | aktif  | `component/card/CardListData.tsx`     | Akan diganti PageHeader (pembungkus halaman list) setelah port UI Refresh ke boilerplate |
| `CardNavTab`        | A       | aktif  | `component/card/CardNavTab.tsx`       | -                                                                                        |
| `CardNotes`         | A       | aktif  | `component/card/CardNotes.tsx`        | -                                                                                        |
| `CardPreview`       | A       | aktif  | `component/card/CardPreview.tsx`      | -                                                                                        |
| `CardSliderDefault` | A       | lama   | `component/card/CardSlider.tsx`       | Tidak dipakai di projek mana pun (inventaris 2026-11-29)                                 |
| `CardSliderWrapper` | A       | aktif  | `component/card/CardSlider.tsx`       | -                                                                                        |
| `CardTitle`         | A       | aktif  | `component/card/CardTitle.tsx`        | -                                                                                        |
| `CardTitleSection`  | A       | aktif  | `component/card/CardTitleSection.tsx` | -                                                                                        |

## modal-offcanvas → [components/modal-offcanvas.md](components/modal-offcanvas.md)

| Komponen                    | Tingkat | Status | File                                            | Catatan |
| --------------------------- | ------- | ------ | ----------------------------------------------- | ------- |
| `ModalAdvanceFilter`        | B       | aktif  | `component/modal/ModalAdvanceFilter.tsx`        | -       |
| `ModalConfirm`              | A       | aktif  | `component/modal/ModalConfirm.tsx`              | -       |
| `ModalConfirmMaxThreeMonth` | A       | aktif  | `component/modal/ModalConfirmMaxThreeMonth.tsx` | -       |
| `ModalConfirmRemove`        | A       | aktif  | `component/modal/ModalConfirmRemove.tsx`        | -       |
| `ModalMiddle`               | A       | aktif  | `component/modal/ModalMiddle.tsx`               | -       |
| `ModalPreviewImage`         | A       | aktif  | `component/modal/ModalPreviewImage.tsx`         | -       |
| `ModalPreviewPDF`           | A       | aktif  | `component/modal/ModalPreviewPDF.tsx`           | -       |
| `OffCanvasGeneral`          | A       | aktif  | `component/offCanvas/OffCanvasGeneral.tsx`      | -       |

## loading → [components/loading.md](components/loading.md)

| Komponen              | Tingkat | Status | File                                        | Catatan                                                                               |
| --------------------- | ------- | ------ | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `LoadingInPage`       | A       | aktif  | `component/loading/LoadingPage.tsx`         | Akan diganti SkeletonList / SidePeek isLoading setelah port UI Refresh ke boilerplate |
| `LoadingNotAvailable` | A       | aktif  | `component/loading/LoadingNotAvailable.tsx` | Akan diganti SkeletonList / SidePeek isLoading setelah port UI Refresh ke boilerplate |
| `LoadingSpinner`      | A       | aktif  | `component/loading/LoadingSpinner.tsx`      | -                                                                                     |
| `LoadingSuspense`     | A       | aktif  | `component/loading/LoadingSuspense.tsx`     | -                                                                                     |

## data-form → [components/data-form.md](components/data-form.md)

| Komponen                       | Tingkat | Status | File                                               | Catatan |
| ------------------------------ | ------- | ------ | -------------------------------------------------- | ------- |
| `SearchEmployee`               | B       | aktif  | `common/dataForm/SearchEmployee.tsx`               | -       |
| `SearchItemWarehouse`          | B       | aktif  | `common/dataForm/SearchItemWarehouse.tsx`          | -       |
| `SearchNetworkSetting`         | B       | aktif  | `common/dataForm/SearchNetworkSetting.tsx`         | -       |
| `SearchPlaces`                 | B       | aktif  | `common/dataForm/SearchPlaces.tsx`                 | -       |
| `SearchProduct`                | B       | aktif  | `common/dataForm/SearchProduct.tsx`                | -       |
| `SearchProductVariant`         | B       | aktif  | `common/dataForm/SearchProductVariant.tsx`         | -       |
| `SelectOptionBranchOffice`     | B       | aktif  | `common/dataForm/SelectOptionBranchOffice.tsx`     | -       |
| `SelectTreeOptionBranchOffice` | B       | aktif  | `common/dataForm/SelectTreeOptionBranchOffice.tsx` | -       |

## common → [components/common.md](components/common.md)

| Komponen                                | Tingkat | Status | File                                                     | Catatan                                                                                                     |
| --------------------------------------- | ------- | ------ | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `HorizontalLoopDataLogic`               | A       | aktif  | `common/list/HorizontalLoopData.logic.tsx`               | -                                                                                                           |
| `VerticalLoopDataLogic`                 | A       | aktif  | `common/list/VerticalLoopData.logic.tsx`                 | -                                                                                                           |
| `App`                                   | A       | lama   | `common/misc/CustomVerticalBarChart.tsx`                 | Sisa kode demo di file chart; kandidat dihapus di boilerplate                                               |
| `BadgeStatus`                           | A       | aktif  | `common/misc/BadgeStatus.tsx`                            | -                                                                                                           |
| `ButtonNavbarSearchServiceLoc`          | A       | aktif  | `common/misc/ButtonNavbarSearchServiceLoc.tsx`           | -                                                                                                           |
| `ButtonTooltipWithActionLogic`          | A       | aktif  | `common/misc/ButtonTooltipWithAction.logic.tsx`          | -                                                                                                           |
| `ButtonWithActionCopyLogic`             | A       | aktif  | `common/misc/ButtonWithActionCopy.logic.tsx`             | -                                                                                                           |
| `CardSettingDataList`                   | A       | aktif  | `common/misc/CardSettingDataList.tsx`                    | -                                                                                                           |
| `ConfirmAuthExpired`                    | A       | aktif  | `common/misc/ConfirmAuthExpired.tsx`                     | -                                                                                                           |
| `ConfirmRemoveListLogic`                | A       | aktif  | `common/misc/ConfirmRemoveList.logic.tsx`                | -                                                                                                           |
| `CoverageMapLayerLogic`                 | B       | aktif  | `common/misc/CoverageMapLayer.logic.tsx`                 | Tidak dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan |
| `CustomLineChart`                       | A       | aktif  | `common/misc/CustomLineChart.tsx`                        | -                                                                                                           |
| `CustomPieChart`                        | A       | aktif  | `common/misc/CustomPieChart.tsx`                         | -                                                                                                           |
| `CustomVerticalBarChart`                | A       | aktif  | `common/misc/CustomVerticalBarChart.tsx`                 | -                                                                                                           |
| `FieldErrorMessage`                     | A       | aktif  | `common/misc/FormError.tsx`                              | -                                                                                                           |
| `FieldValidMessage`                     | A       | aktif  | `common/misc/FormValid.tsx`                              | -                                                                                                           |
| `FormUploadFileWithActionPreviewLogic`  | A       | aktif  | `common/misc/FormUploadFileWithActionPreview.logic.tsx`  | -                                                                                                           |
| `GoogleMapLogic`                        | B       | aktif  | `common/misc/GoogleMap.logic.tsx`                        | -                                                                                                           |
| `ModalConfirmLogout`                    | A       | aktif  | `common/misc/ModalConfirmLogout.tsx`                     | -                                                                                                           |
| `ModalPreviewFile`                      | A       | aktif  | `common/misc/ModalPreviewFile.tsx`                       | -                                                                                                           |
| `ModalWithActionFormCRUDLogic`          | A       | aktif  | `common/misc/ModalWithActionFormCRUD.logic.tsx`          | -                                                                                                           |
| `OffCanvasWithActionFormCRUDLogic`      | A       | aktif  | `common/misc/OffCanvasWithActionFormCRUD.logic.tsx`      | -                                                                                                           |
| `OpenStreetMapLogic`                    | B       | aktif  | `common/misc/OpenStreetMap.logic.tsx`                    | Tidak dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan |
| `PreviewFile`                           | B       | aktif  | `common/misc/PreviewFile.tsx`                            | -                                                                                                           |
| `PreviewFileModalLogic`                 | A       | aktif  | `common/misc/PreviewFileModal.logic.tsx`                 | -                                                                                                           |
| `PreviewFileModalMultiLogic`            | A       | aktif  | `common/misc/PreviewFileModalMulti.logic.tsx`            | -                                                                                                           |
| `PreviewFileModalWithActionButtonLogic` | A       | aktif  | `common/misc/PreviewFileModalWithActionButton.logic.tsx` | -                                                                                                           |
| `SelectOptionMultiBranchOffice`         | B       | lama   | `common/misc/SelectOptionMultiBranchOffice.tsx`          | Tidak dipakai di projek mana pun (inventaris 2026-11-29)                                                    |
| `TableRowThemeLogic`                    | A       | aktif  | `common/table/TableRowTheme.logic.tsx`                   | -                                                                                                           |
| `TableThemeLogic`                       | A       | aktif  | `common/table/TableTheme.logic.tsx`                      | -                                                                                                           |

## structure → [components/structure.md](components/structure.md)

| Komponen               | Tingkat | Status | File                                               | Catatan                                                  |
| ---------------------- | ------- | ------ | -------------------------------------------------- | -------------------------------------------------------- |
| `CreatePortalLayout`   | C       | aktif  | `component/layout/CreatePortal.layout.tsx`         | -                                                        |
| `MainMenu`             | C       | aktif  | `component/layout/_menu/Main.menu.tsx`             | -                                                        |
| `NavbarLayout`         | C       | aktif  | `component/layout/Navbar.layout.tsx`               | -                                                        |
| `NotificationList`     | C       | aktif  | `component/layout/component/NotificationList.tsx`  | -                                                        |
| `Page403Layout`        | C\*     | aktif  | `component/layout/Page403.layout.tsx`              | -                                                        |
| `Page404Layout`        | C\*     | aktif  | `component/layout/Page404.layout.tsx`              | -                                                        |
| `PageComingSoonLayout` | C\*     | aktif  | `component/layout/PageComingSoon.layout.tsx`       | -                                                        |
| `ShortAddDropdownMenu` | C       | aktif  | `component/layout/_menu/ShortAddDropdown.menu.tsx` | -                                                        |
| `SidebarLayout`        | C       | aktif  | `component/layout/Sidebar.layout.tsx`              | -                                                        |
| `SidebarSecondLayout`  | C       | aktif  | `component/layout/SidebarSecond.layout.tsx`        | -                                                        |
| `SuspenseLayout`       | C       | aktif  | `component/layout/Suspense.layout.tsx`             | -                                                        |
| `WrapPermissionLayout` | C       | aktif  | `component/layout/WrapPermission.layout.tsx`       | -                                                        |
| `AppRouteWrap`         | C       | lama   | `component/wrapping/AppRoute.wrap.tsx`             | Tidak dipakai di projek mana pun (inventaris 2026-11-29) |
| `ErrorBoundary`        | C       | aktif  | `component/wrapping/ErrorBoundary.tsx`             | -                                                        |
| `FormWrap`             | C       | aktif  | `component/wrapping/Form.wrap.tsx`                 | -                                                        |
| `MainLayoutWrap`       | C       | aktif  | `component/wrapping/MainLayout.wrap.tsx`           | -                                                        |
| `PrivatePageWrap`      | C       | aktif  | `component/wrapping/PrivatePage.wrap.tsx`          | -                                                        |
