---
layout: dataset
header_mode: static
title: Clinical Data | TAIR
description: Clinical data for stroke intervention research and development.
permalink: /clinical-data/

dataset:
  subheadline: Clinical and Derivative Datasets
  headline: Multimodal Imaging Dataset for Cerebrovascular Disease
  text: >-
    The TAIR database includes vascular imaging data that represents the critical imaging modalities essential for neurovascular procedures. These modalities are used to visualize the vascular anatomy, identify pathology, and guide procedures. These targeted datasets support workflows connected with the TAIR testbed, and also support community-wide clinical and diagnostic research. A flexible permissive license allows use in academic, government, and commercial applications.

  tags:
    - stroke
    - CTA
    - MRA
    - x-ray fluoroscopy
    - NIfTI
    - segmentation
    - neurovascular

  terms:
    id: terms-of-use
    title: Terms of use
    intro: >-
      By accessing, downloading, or using this dataset, you explicitly agree to the following legally binding conditions:
    items:
      - label: No Re-identification
        text: >-
          You shall not attempt to re-identify, de-anonymize, or discover the identity of any individual patient or healthcare provider contained within this dataset.
      - label: No Data Reconstruction
        text: >-
          You are strictly prohibited from using machine learning models, statistical methods, or algorithmic reconstruction techniques to reverse-engineer individual-level clinical profiles or personal identifiers.
      - label: No Data Linking
        text: >-
          You shall not link, merge, or cross-reference this dataset with any other external datasets, public records, or auxiliary data sources that could facilitate patient identification.
      - label: Reporting Requirements
        text: >-
          If you accidentally discover or reconstruct any identifying patient information during your analysis, you must immediately cease testing, notify the dataset administrator at <a href="mailto:TAIRcontact@kitware.com">TAIRcontact@kitware.com</a>, and securely delete all reconstructed artifacts.
    closing: >-
      Any violation of these terms constitutes a severe breach of data privacy protocols and may result in the immediate revocation of data access privileges, institutional reporting, and civil or criminal legal action.

  metadata:
    - label: Contact
      value: <a href="mailto:TAIRcontact@kitware.com">TAIRcontact@kitware.com</a>
    - label: License
      value: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>
    - label: Created
      value: November 13, 2026
    - label: Last update
      value: December 30, 2026
    - label: Data utilization
      value: Usage report
      url: /usage/

  # Contact card shown in each dataset's Resources tab
  help:
    title: Questions about the data?
    text: Contact the TAIR team with questions about the datasets, file contents, or citing TAIR in your work.
    email: TAIRcontact@kitware.com

  groups:
    - clinical
    - derivative

  clinical:
    id: clinical-dataset
    title: Clinical Dataset
    # Dataset descriptions live in _data/datasets.yml
    components:
      - cta_mra
      - fluoroscopy

    download:
      label: Download
      info: 70 GB | .zip
      url: "https://multimodal-imaging-for-cerebrovascular-disease.s3.us-east-1.amazonaws.com/tair-project-data.zip"
      icon: ri-download-line
      more_label: Command line, tutorial & data dictionary
      description: The complete clinical dataset, CTA/MRA and fluoroscopy, as a single archive.
      facts:
        - label: Size
          value: 70 GB
        - label: Format
          value: .zip

    advanced:
      steps:
        - text: Install the <a href="https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html">AWS CLI</a>.<br><em class="text-xs">No AWS account is required</em>.
        - text: Run the command below to download the data
      command: >-
        aws s3 cp s3://multimodal-imaging-for-cerebrovascular-disease/tair-project-data.zip . --no-sign-request
      note: Please ensure sufficient disk space when downloading.

    resources:
      - label: Tutorial notebook
        description: A hands-on Python notebook. Find a patient in manifest.csv, download just that patient's data, and load a CTA/MRA volume and a fluoroscopy video.
        url: /_notebooks/tutorial.ipynb
        download: tutorial.ipynb
        button_label: Download notebook
        icon: ri-book-open-line
        meta:
          - Python 3.10+
          - 30–45 minutes
          - No AWS account needed
        secondary:
          label: View on GitHub
          url: https://github.com/Kitware/TAIR/blob/main/_notebooks/tutorial.ipynb
          new_tab: true
      - label: Data organization and data dictionary
        description: How the dataset is organized, what each file contains, and which patients have which data.
        url: /clinical-data/data-dictionary/#clinical-dataset
        button_label: Open data dictionary
        icon: ri-file-list-3-line
        sections:
          - label: Data organization
            url: /clinical-data/data-dictionary/#clinical-data-organization
          - label: Data manifest
            url: /clinical-data/data-dictionary/#clinical-data-manifest
          - label: Patient coverage
            url: /clinical-data/data-dictionary/#clinical-patient-coverage
          - label: Data dictionary
            url: /clinical-data/data-dictionary/#clinical-data-dictionary

    citation:
      label: Cite the Clinical Dataset
      code: |
        @dataset{tair2026,
          author    = {Lee, Yueh Z. and de Siqueira Bucci, Ana C. and Ho, James and Paniagua, Beatriz and Vicory, Jared and Ravikumar, Sadhana and Nagler, Mike and Webb, Jeffrey B. and Clipp, Rachel B.},
          title     = {{TAIR}: Multimodal Imaging Dataset
                      for Cerebrovascular Disease},
          year      = {2026},
          version   = {1.0},
          publisher = {AWS Registry of Open Data},
          url       = {https://tair.kitware.com/clinical-data},
        }

  derivative:
    id: derivative-dataset
    title: Derivative Dataset
    # Dataset description lives in _data/datasets.yml
    components:
      - derivative

    # PLACEHOLDER: sample download and links. Replace with real values before merging.
    download:
      label: Download
      info: 86.3 GB | .zip
      url: "https://multimodal-imaging-for-cerebrovascular-disease.s3.us-east-1.amazonaws.com/tair-derivative.zip"
      icon: ri-download-line
      more_label: Command line & data dictionary
      description: The complete derivative dataset as a single archive.
      facts:
        - label: Size
          value: 86.3 GB
        - label: Format
          value: .zip

    advanced:
      steps:
        - text: Install the <a href="https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html">AWS CLI</a>.<br><em class="text-xs">No AWS account is required</em>.
        - text: Run the command below to download the data
      command: >-
        aws s3 cp s3://multimodal-imaging-for-cerebrovascular-disease/tair-derivative.zip . --no-sign-request
      note: Please ensure sufficient disk space when downloading.

    resources:
      - label: Data organization and data dictionary
        description: How the derivative dataset is organized, what each file contains, and the fields in its metadata.
        url: /clinical-data/data-dictionary/#derivative-dataset
        button_label: Open data dictionary
        icon: ri-file-list-3-line
        sections:
          - label: Data organization
            url: /clinical-data/data-dictionary/#derivative-data-organization
          - label: Data manifest
            url: /clinical-data/data-dictionary/#derivative-data-manifest
          - label: Data dictionary
            url: /clinical-data/data-dictionary/#derivative-data-dictionary

    citation:
      label: Cite the Derivative Dataset
      code: |
        @dataset{tairderivative2026,
          author    = {Vicory, Jared and Ravikumar, Sadhana and Adams, Jadie and Lee, Yueh Z. and de Siqueira Bucci, Ana C. and Paniagua, Beatriz and Webb, Jeffrey B. and Clipp, Rachel B.},
          title     = {{TAIR}: Derivative Imaging Dataset
                      for Cerebrovascular Disease},
          year      = {2026},
          version   = {1.0},
          publisher = {AWS Registry of Open Data},
          url       = {https://tair.kitware.com/clinical-data},
        }

  contributors:
    - Kitware, Inc.
    - University of North Carolina at Chapel Hill
---
