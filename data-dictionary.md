---
layout: page
header_mode: static
title: Data Organization and Data Dictionary | TAIR
description: How the TAIR clinical dataset is organized, and what each file and column contains.
permalink: /clinical-data/data-dictionary/
subheadline: Clinical dataset
headline: Data Organization and Data Dictionary
intro: How the clinical dataset is organized, and what each file and column contains.
back:
  label: Back to the Clinical Dataset
  url: /clinical-data/
---

On this page: [Clinical dataset](#clinical-dataset) · [Data organization](#clinical-data-organization) · [Data manifest](#clinical-data-manifest) · [Patient coverage](#clinical-patient-coverage) · [Data dictionary](#clinical-data-dictionary) · [Derivative dataset](#derivative-dataset)

## Clinical dataset {#clinical-dataset}

*Source snapshot from tair-project-data captured Dec 9, 2026.*

### Data organization {#clinical-data-organization}

The tree shows the file types found across the dataset. Each patient may have a subset of the file types shown.

```text
tair-project-data/
├── manifest.csv
└── <patient_id>/
    ├── FLUORO/
    │   └── <plane>/
    │       ├── <label>_<take>_masked.mp4
    │       ├── <label>_<take>_masked_roadmap.mp4
    │       ├── <label>_<take>_masked_unlabeled.mp4
    │       ├── <label>_<take>_masked_WC2.mp4
    │       ├── <label>_<take>_masked_WC5.mp4
    │       ├── <label>_<take>_masked_WC22.mp4
    │       ├── <label>_<take>_masked_WC23.mp4
    │       ├── <label>_<take>_masked_WC35.mp4
    │       ├── <label>_<take>_masked_WC50.mp4
    │       └── <label>_<take>_masked_ocr.csv
    └── SCANS/
        ├── CTA-HN_defaced.nii.gz
        ├── CTA-H_defaced.nii.gz
        ├── CTA-H_defaced_2.nii.gz
        ├── CTA-N_defaced.nii.gz
        ├── MRA-H_defaced.nii
        └── MRA-H_defaced.nii.gz
```

Placeholders use five-digit patient IDs, plane folders A/B/C, clip labels A1/B1/title, and take codes t00/t01. See [Directory and filename metadata](#directory-and-filename-metadata) for what each part of a path means.

### Data manifest {#clinical-data-manifest}

#### File counts by data group

{% include data-table.html rows=site.data.clinical.file_counts numeric="Files,Patients" code="Relative source path or pattern" %}

#### Manifest-to-directory reconciliation

{% include data-table.html rows=site.data.clinical.manifest_reconciliation numeric="Manifest positive patients,Disk positive patients,Differing values" code="Manifest field" %}

Reconciliation uses the 495 manifest IDs. 5 patient folders have no manifest row, and 0 manifest IDs have no folder. Overlaps count each patient once per pair. CTA and MRA each include all available scan regions.

### Patient coverage {#clinical-patient-coverage}

One row per five-digit ID in the manifest or directory. File counts come from the directory. Differences show manifest → disk. The A/B/C column lists FLUORO folders with recognized files.

<div class="not-prose flex flex-wrap items-center gap-4" data-table-filter="patient-coverage">
<label class="input input-sm rounded-none">
<i class="ri-search-line" aria-hidden="true"></i>
<input type="search" placeholder="Filter by patient ID or scan code" aria-label="Filter patient coverage" data-filter-text>
</label>
<label class="flex cursor-pointer items-center gap-2 text-sm">
<input type="checkbox" class="checkbox checkbox-sm rounded-none" data-filter-differences>
Only patients with manifest differences
</label>
<span class="text-sm text-base-content/60" data-filter-count></span>
</div>

{% include data-table.html rows=site.data.clinical.patient_coverage numeric="MP4 files,OCR CSVs,Scans" code="Patient ID" id="patient-coverage" scroll=true %}

<script>
  (function () {
    const controls = document.querySelector('[data-table-filter="patient-coverage"]');
    const table = document.getElementById("patient-coverage");
    if (!controls || !table) return;
    const text = controls.querySelector("[data-filter-text]");
    const diffOnly = controls.querySelector("[data-filter-differences]");
    const count = controls.querySelector("[data-filter-count]");
    const rows = Array.from(table.tBodies[0].rows);
    function update() {
      const query = text.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach(function (row) {
        const cells = row.cells;
        const matchesText = !query || [0, 7].some(function (i) {
          return cells[i].textContent.toLowerCase().includes(query);
        });
        const hasDiff = cells[cells.length - 1].textContent.trim() !== "";
        const visible = matchesText && (!diffOnly.checked || hasDiff);
        row.hidden = !visible;
        if (visible) shown++;
      });
      count.textContent = shown + " of " + rows.length + " patients";
    }
    text.addEventListener("input", update);
    diffOnly.addEventListener("change", update);
    update();
  })();
</script>

### Data dictionary {#clinical-data-dictionary}

Definitions marked "inferred" are based on the exported fields, values, and file paths.

#### Patient manifest metadata

Fields in `manifest.csv`.

{% include data-table.html rows=site.data.clinical.manifest_fields code="Field" %}

#### Fluoroscopy OCR fields

Each `*_ocr.csv` sidecar contains one row per frame. The clip key is patient ID, FLUORO subfolder, label, and take.

{% include data-table.html rows=site.data.clinical.ocr_fields code="Field" %}

#### OCR header layouts

{% include data-table.html rows=site.data.clinical.ocr_layouts numeric="Files,Data rows" %}

#### Directory and filename metadata

{% include data-table.html rows=site.data.clinical.filename_fields code="Field" %}

## Derivative dataset {#derivative-dataset}

### Data organization {#derivative-data-organization}

The derivative products are organized into annotated patient data and synthetic 3D geometries.

```text
TAIR_Derivative_Products/
├── data_manifest.csv
├── data_dictionary.json
├── README.md
│
├── annotated_patient/
│   ├── PATIENT_001/
│   │   ├── fluoroscopy/
│   │   │   └── FLUORO_001/
│   │   │       ├── images.dcm
│   │   │       ├── annotations.json
│   │   │       └── metadata.json
│   │   │
│   │   └── cta_mra_segmentations/
│   │       └── SEG_001/
│   │           ├── image.nii.gz
│   │           ├── segmentation.nii.gz
│   │           ├── annotations.json
│   │           └── metadata.json
│   │
│   ├── PATIENT_002/
│   └── PATIENT_003/
│
└── synthetic_3d_geometries/
    ├── SYN_001/
    │   ├── vascular_geometry.vtp
    │   ├── centerlines.vtp
    │   ├── surrounding_tissue.vtp
    │   ├── labels.json
    │   └── metadata.json
    │
    └── SYN_002/
```

### Data dictionary {#derivative-data-dictionary}

#### Data manifest fields

Fields in `data_manifest.csv`.

{% include data-table.html rows=site.data.derivative.manifest_fields code="Field" %}

#### Common metadata fields

Fields shared by the metadata of all TAIR derivative products.

{% include data-table.html rows=site.data.derivative.common_metadata_fields code="Field" %}

#### Fluoroscopy metadata and annotation fields

Fields in `metadata.json`, one per case and imaging plane.

{% include data-table.html rows=site.data.derivative.fluoroscopy_metadata_fields code="Field" %}

#### Fluoroscopy annotation labels and contrast injection metadata

{% include data-table.html rows=site.data.derivative.fluoroscopy_labels_contrast group="Group" %}

#### Vessel labels

Vessel labels across the dataset (100 cases). `label_id` and `anatomical_label` are as in `metadata.json`. Cases is the number of cases in which the structure is segmented. This labeling follows the TopBrain convention.

{% include data-table.html rows=site.data.derivative.vessel_labels group="Group" numeric="label_id,Cases" code="anatomical_label" %}

#### CTA/MRA segmentation metadata and annotation fields

Fields in `metadata.json`, one per case.

{% include data-table.html rows=site.data.derivative.cta_mra_segmentation_fields group="Group" code="Field" %}

#### Synthetic case metadata fields

Fields in the metadata JSON, one per synthetic case.

{% include data-table.html rows=site.data.derivative.synthetic_case_fields group="Group" code="Field" %}
