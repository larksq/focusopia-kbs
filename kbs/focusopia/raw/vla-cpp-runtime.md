---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1919
focusopia_cluster_tags:
  - focusopia/cluster/vla-cpp-runtime-1919
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vla-cpp-runtime-1919
---

# VLA.cpp Runtime

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-e9ae62c9279e",
  "source_nickname": "VLA.cpp Runtime",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-09",
  "phase": "monitor",
  "generated_at": "2026-06-09T12:38:50.599Z",
  "batch_id": "manual-2026-06-09-a967fbd03787",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: vla.cpp: A Unified Inference Runtime for Vision-Language-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "vla.cpp: A Unified Inference Runtime for Vision-Language-Action Models",
  "url": "https://arxiv.org/abs/2606.08094",
  "canonical_url": "https://arxiv.org/abs/2606.08094",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Khanh D. Nguyen, Hung T. Ho, Chinh T. Nguyen, Thanh Q. Duong, Linh D. Le, Duy M. H. Nguyen, Vien A. Ngo, An T. Le",
  "site_name": "arXiv",
  "published_at": "2026-06-06T10:45:40Z",
  "updated_at": "",
  "observed_at": "2026-06-09T12:38:50.599Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: vla.cpp: A Unified Inference Runtime for Vision-Language-Action Models
Authors: Khanh D. Nguyen, Hung T. Ho, Chinh T. Nguyen, Thanh Q. Duong, Linh D. Le, Duy M. H. Nguyen, Vien A. Ngo, An T. Le
arXiv: https://arxiv.org/abs/2606.08094
Published: 2026-06-06
Selection rationale: Unified VLA inference runtime; direc

## Metadata Text
Manual source: vla.cpp: A Unified Inference Runtime for Vision-Language-Action Models
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Khanh D. Nguyen, Hung T. Ho, Chinh T. Nguyen, Thanh Q. Duong, Linh D. Le, Duy M. H. Nguyen, Vien A. Ngo, An T. Le
Site: arXiv

## Source Text
Title: vla.cpp: A Unified Inference Runtime for Vision-Language-Action Models
Authors: Khanh D. Nguyen, Hung T. Ho, Chinh T. Nguyen, Thanh Q. Duong, Linh D. Le, Duy M. H. Nguyen, Vien A. Ngo, An T. Le
arXiv: https://arxiv.org/abs/2606.08094
Published: 2026-06-06
Selection rationale: Unified VLA inference runtime; directly expands KB coverage on deployment infrastructure for physical agents.
Abstract: Vision-Language-Action (VLA) policies are typically shipped as Python/PyTorch stacks that assume a workstation-class GPU, a mismatch for the hardware on which robots actually run. We present vla.cpp, a portable C++ inference runtime built on llama.cpp. To our knowledge, it is the first ggml-class engine to natively serve the flow-matching and diffusion VLA inference pattern, in which a cached vision-language prefix is consumed by a cross-attending action expert integrated over several solver steps. A single runtime serves seven architectures spanning five backbone and four action-head families behind one request/response protocol, with each model packaged as a self-contained bundle. On LIBERO-Object, the engine matches a state-of-the-art checkpoint to within one episode out of 200, and runs BitVLA at 100% success in 1.3 GiB of memory. The same bundle runs unchanged across three hardware tiers, from a consumer GPU down to an 8 GB embedded module. A cross-hardware roofline analysis shows that batch-1 VLA inference is compute-bound, so utilization rather than bandwidth is the deployment lever; an IMMA ladder GEMM derived from this analysis cuts BitVLA per-step latency by 4.5x. We then frame an on-robot stress test on an ALOHA arm that isolates the latency constraint under which a learned VLA must replan against a moving target on the hardware it was trained for. Code, demo videos, and the reproducible benchmark scaffold are available at https://fai-modelopt-tech.github.io/vla-cpp.github.io/.
