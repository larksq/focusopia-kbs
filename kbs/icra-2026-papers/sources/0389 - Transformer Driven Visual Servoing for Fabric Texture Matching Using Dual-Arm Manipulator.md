---
doc_type: source
venue: ICRA 2026
paper_index: 389
---

# 0389. Transformer Driven Visual Servoing for Fabric Texture Matching Using Dual-Arm Manipulator

## Provenance

- arXiv: http://arxiv.org/abs/2511.21203v4
- PDF: https://arxiv.org/pdf/2511.21203v4
- Authors: Fuyuki Tokuda, Akira Seino, Akinari Kobayashi, Kai Tang, Kazuhiro Kosuge
- Local PDF: not downloaded

## Linked summary

- [[summaries/0389 - Transformer Driven Visual Servoing for Fabric Texture Matching Using Dual-Arm Manipulator]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/that-combines|That Combines]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

In this paper, we propose a method to align and place a fabric piece on top of another using a
dual-arm manipulator and a grayscale camera, so that their surface textures are accurately matched.
We propose a novel control scheme that combines Transformer-driven visual servoing with dualarm
impedance control. This approach enables the system to simultaneously control the pose of the fabric
piece and place it onto the underlying one while applying tension to keep the fabric piece flat. Our
transformer-based network incorporates pretrained backbones and a newly introduced Difference
Extraction Attention Module (DEAM), which significantly enhances pose difference prediction
accuracy. Trained entirely on synthetic images generated using rendering software, the network
enables zero-shot deployment in real-world scenarios without requiring prior training on specific
fabric textures. Real-world experiments demonstrate that the proposed system accurately aligns
fabric pieces with different textures.

