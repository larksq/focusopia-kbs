---
doc_type: short
full_text: sources/1959 - WiTTA-Bench - Benchmarking Test-Time Adaptation for WiFi Sensing.md
---

# 1959. WiTTA-Bench: Benchmarking Test-Time Adaptation for WiFi Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** WiTTA-Bench: Benchmarking Test-Time Adaptation for WiFi Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_WiTTA-Bench_Benchmarking_Test-Time_Adaptation_for_WiFi_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_WiTTA-Bench_Benchmarking_Test-Time_Adaptation_for_WiFi_Sensing_CVPR_2026_paper.pdf

## Abstract-backed summary

WiFi sensing offers passive and privacy-preserving perception that complements vision-based sensing,
but its performance degrades sharply under domain shifts caused by changes in environment, subjects,
or hardware. This challenge is exacerbated in real-world deployments where source data are
unavailable, motivating test-time adaptation (TTA) as a practical solution for self-calibration
using only unlabeled target samples. We introduce WiTTA-Bench, the first comprehensive benchmark for
WiFi TTA, covering 20 representative methods, two adaptation protocols (OTTA and TTDA), and three
major physics-induced shifts in WiFi: cross-environment, cross-subject, and cross-device.
Furthermore, we contribute a new dataset featuring paired recordings from heterogeneous devices to
bridge the cross-device gap. Extensive experiments reveal three key insights unique to WiFi sensing:
(i) WiFi domain shifts exhibit a physics-induced hierarchy; (ii) OTTA and TTDA are complementary;
(iii) OTTA is generally more robust to hyperparameters, while TTDA is more sensitive due to
recursive self-training. WiTTA-Bench establishes the first systematic foundation for adaptive,
robust, and deployable WiFi sensing under realistic wireless conditions.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1959 - WiTTA-Bench - Benchmarking Test-Time Adaptation for WiFi Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bing, Wang, Qiang, Lu, Junda, Zhang, Le, Liu, Yun, Zhu, Ce, Cui, Wei

