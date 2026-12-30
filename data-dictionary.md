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

The TAIR derivative products dataset contains (1) fluoroscopy images with anatomical, device, and procedural annotations; (2) computed tomography angiography (CTA) and magnetic resonance angiography (MRA) segmentations with anatomical annotations; and (3) synthetic three-dimensional vascular geometries with centerlines, anatomical and pathology labels, and corresponding surrounding tissue. Clinical derivatives are grouped by pseudonymous patient identifier; synthetic geometries are maintained separately.

### Data organization {#derivative-data-organization}

*Organization as of December 30, 2026.*

The dataset is organized into four top-level collections: fluoroscopy annotations, CTA/MRA segmentations, independently generated synthetic vascular geometries, and synthetic geometries with added pathology. The fluoroscopy and CTA/MRA collections are each organized by patient ID. Each fluoroscopy patient directory holds one subdirectory per imaging plane with the annotation and visualization videos, contrast injection annotations, and metadata. Each CTA/MRA patient directory holds the defaced source image, the vessel segmentation labelmap, the vessel centerlines (one file per connected component of the vessel tree), the surface mesh, and a metadata file. Not every patient has both fluoroscopy and CTA/MRA data. Patient IDs are shared across the two collections, so data from the same patient can be linked, and the data manifest lists which modalities are available for each patient. Each synthetic case directory contains the synthetic image, segmentation, centerlines, surface mesh, abdomen image, full-body mesh and centerlines, and metadata. Each pathology directory holds a synthetic case with an added pathology, named by case ID and pathology type, with its image, segmentation, centerlines, surface mesh, and metadata.

```text
TAIR_Derivative_Products/
├── data_manifest.csv
├── data_dictionary.json
├── README.md
│
├── fluoroscopy_annotations/
│   ├── <PATIENT_ID>/                              e.g. 00136
│   │   └── <PLANE>/                               imaging plane, e.g. A
│   │       ├── <PATIENT_ID>_<PLANE>_annotations.mp4
│   │       ├── <PATIENT_ID>_<PLANE>_visualization.mp4
│   │       ├── <PATIENT_ID>_<PLANE>_metadata.json
│   │       └── <PATIENT_ID>_<PLANE>_contrast_injections.json
│   ├── <PATIENT_ID>/
│   └── ...
│
├── cta_mra_segmentations/
│   ├── <PATIENT_ID>/                              e.g. 00020
│   │   ├── <PATIENT_ID>_CTA-H_defaced.nii.gz      (or _CTA-HN_defaced.nii.gz)
│   │   ├── <PATIENT_ID>_cta_postprocessed_v2_coretree_newlabels_manual.seg.nrrd
│   │   ├── metadata.json
│   │   ├── centerlines/
│   │   │   ├── <PATIENT_ID>_sdf_c0_centerlines.vtp
│   │   │   ├── <PATIENT_ID>_sdf_c1_centerlines.vtp          if present
│   │   │   └── <PATIENT_ID>_sdf_c2_centerlines.vtp          if present
│   │   └── mesh/
│   │       └── <PATIENT_ID>_cta_postprocessed_v2_coretree_newlabels_manual_mesh_sdf_s0.5_sep0.6_main5.vtp
│   ├── <PATIENT_ID>/
│   └── ...
│
├── synthetic_3d_geometries/
│   ├── synthetic_<SYNTHETIC_CASE_ID>/
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_centerlines.vtp
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_mesh.vtp
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_image.nii.gz
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_segmentation.nii.gz
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_abdomen.nii.gz
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_mesh_fullbody.nii.gz
│   │   ├── synthetic_<SYNTHETIC_CASE_ID>_centerlines_fullbody.nii.gz
│   │   └── metadata.json
│   ├── synthetic_<SYNTHETIC_CASE_ID>/
│   └── ...
│
└── synthetic_3d_pathology/
    ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>/
    │   ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>_centerlines.vtp
    │   ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>_mesh.vtp
    │   ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>_image.nii.gz
    │   ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>_segmentation.nii.gz
    │   └── metadata.json
    ├── synthetic_<SYNTHETIC_CASE_ID>_<PATHOLOGY_TYPE>/
    └── ...
```

### Data manifest {#derivative-data-manifest}

The manifest is distributed as a comma-separated values (CSV) file named `data_manifest.csv` at the root of the dataset. Each row in the manifest represents a single released file. Multiple files belonging to the same derivative product share a common product identifier.

{% include data-table.html rows=site.data.derivative.manifest_fields code="Field" %}

### Data dictionary {#derivative-data-dictionary}

The data dictionary specifies metadata fields, data types, units, and annotation conventions.

#### Common metadata fields

Each product's `metadata.json` should include the applicable common fields below. Patient identifiers must be pseudonymous and must not encode direct patient identifiers.

{% include data-table.html rows=site.data.derivative.common_metadata_fields code="Field" %}

#### Fluoroscopy metadata and annotation fields

Fluoroscopy derivatives include, for each case and imaging plane, two videos with frame-level annotations of devices and vessels, and the times of contrast injections. Contrast injection fields belong in `contrast_injections.json`; frame count, frame rate, and image size are properties of the video files. The fields below are in `metadata.json`, one per case and imaging plane.

{% include data-table.html rows=site.data.derivative.fluoroscopy_metadata_fields code="Field" %}

#### Fluoroscopy annotation labels and contrast injection metadata

The visualization video shows the original frame (left) beside the same frame with the annotation masks overlaid (right). A red frame outline lasting approximately 1 s marks each contrast injection. The annotations video shows only the masks, on a black background, and is intended to facilitate per-frame mask extraction: each label can be extracted by its color, and frames correspond one-to-one with those of the visualization video.

{% include data-table.html rows=site.data.derivative.fluoroscopy_labels_contrast group="Group" %}

#### Vessel labels

CTA/MRA derivatives include source images, segmentation labelmaps, and anatomical annotations. The vessel labels below cover the dataset (100 cases). `label_id` and `anatomical_label` are as in `metadata.json`, and Cases is the number of cases in which the structure is segmented. This labeling follows the TopBrain convention.

{% include data-table.html rows=site.data.derivative.vessel_labels group="Group" numeric="label_id,Cases" code="anatomical_label" %}

#### CTA/MRA segmentation metadata and annotation fields

Per-structure measurements may be represented as repeated records rather than scalar image-level fields. The fields below are in `metadata.json`, one per case.

{% include data-table.html rows=site.data.derivative.cta_mra_segmentation_fields group="Group" code="Field" %}

Validation metadata should identify the reference segmentation and the exact calculation method. TAIR's proposed validation targets of Dice coefficient ≥ 0.72 and average Hausdorff distance ≤ 0.5 mm are acceptance criteria, not measured results.

#### Synthetic case metadata fields

Synthetic derivatives include vascular surface geometry, vessel centerlines, anatomical and pathology labels, and surrounding tissue. Branch-level and pointwise measurements should be stored in appropriately indexed geometry arrays when available. The fields below are in the metadata JSON, one per synthetic case.

{% include data-table.html rows=site.data.derivative.synthetic_case_fields group="Group" code="Field" %}

#### Anatomical and pathology label categories

A shared controlled vocabulary should be applied across products, with the final label set tailored to released anatomical regions.

{% include data-table.html rows=site.data.derivative.label_categories code="Category" %}

#### Data types, units, and coordinate conventions

Distances and vessel diameters should use millimeters, areas square millimeters, volumes cubic millimeters, branching angles degrees, curvature inverse millimeters, and tortuosity dimensionless values. Fluoroscopy annotation coordinates use image pixels unless otherwise specified. Three-dimensional products must declare coordinate conventions (e.g., LPS, RAS, or local) and units. Related products should document required transformations. Missing values should use explicit null representations where supported. Definitions of tortuosity, curvature, and pathology severity must be documented to prevent ambiguous interpretation.

#### Data provenance and validation

Each product should record source identifiers, processing software and versions, generation methods, annotation review status, quality metrics, schema version, creation date, and product relationships. Clinical derivatives should include documented de-identification and distribution status without exposing direct patient identifiers. The data manifest tracks file paths, formats, checksums, and relationships, while the data dictionary defines the interpretation of their contents.
