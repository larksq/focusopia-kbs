---
doc_type: short
full_text: sources/3739 - YOLO-Master - MOE-Accelerated with Specialized Transformers for Enhanced Real-time Detection.md
---

# 3739. YOLO-Master: MOE-Accelerated with Specialized Transformers for Enhanced Real-time Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** YOLO-Master: MOE-Accelerated with Specialized Transformers for Enhanced Real-time Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_YOLO-Master_MOE-Accelerated_with_Specialized_Transformers_for_Enhanced_Real-time_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_YOLO-Master_MOE-Accelerated_with_Specialized_Transformers_for_Enhanced_Real-time_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing Real-Time Object Detection (RTOD) methods commonly adopt YOLO-like architectures for their
favorable trade-off between accuracy and speed. However, these models rely on static dense
computation that applies uniform processing to all inputs, misallocating representational capacity
and computational resources such as over-allocating on trivial scenes while under-serving complex
ones. This mismatch results in both computational redundancy and suboptimal detection performance.To
overcome this limitation, we propose YOLO-Master, a novel YOLO-like framework that introduces
image-level adaptive computation for RTOD. This is achieved through an Efficient Sparse
Mixture-of-Experts (ES-MoE) block that dynamically allocates computational resources to each input
according to its scene complexity. At its core, a lightweight dynamic routing network guides expert
specialization during training through a diversity enhancing objective, encouraging complementary
expertise among experts. Additionally, the routing network adaptively learns to activate only the
most relevant experts, thereby improving detection performance while minimizing computational
overhead during inference.Comprehensive experiments on five large-scale benchmarks demonstrate the
superiority of YOLO-Master. On MS COCO, our model achieves 42.4% AP with 1.62ms latency,
outperforming YOLOv13-N by +0.8% mAP and 17.8% faster inference. Notably, the gains are most
pronounced on challenging dense scenes, while the model preserves efficiency on typical inputs and
maintains real-time inference speed. Github: https://github.com/Tencent/YOLO-Master/

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3739 - YOLO-Master - MOE-Accelerated with Specialized Transformers for Enhanced Real-time Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Xu, Peng, Jinlong, Gan, Zhenye, Zhu, Jiawen, Liu, Jun

