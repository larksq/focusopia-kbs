---
doc_type: short
full_text: sources/0846 - Planar-Sector LOS Guidance for Interception of Agile Targets with Lifting-Wing Quadcopters.md
---

# 0846. Planar-Sector LOS Guidance for Interception of Agile Targets with Lifting-Wing Quadcopters

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Planar-Sector LOS Guidance for Interception of Agile Targets with Lifting-Wing Quadcopters
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.10639v2
- PDF: https://arxiv.org/pdf/2606.10639v2

## Abstract-backed summary

Autonomous visual interception of agile aerial targets is challenging due to unpredictable target
motion, limited sensing, and the strong coupling between target visibility and interceptor
maneuverability. Most existing strapdown-camera interception methods preserve visibility using conic
line-of-sight (LOS) constraints that keep the target near the image center. While safe, such
symmetric constraints unnecessarily restrict maneuverability and can significantly reduce the usable
thrust for pursuit. Motivated by the observation that aggressive FPV pilots do not maintain equal
visibility margins in all image directions, this paper proposes a Planar-Sector Line-of-Sight
(PS-LOS) guidance framework for autonomous interception using a lifting-wing quadcopter equipped
with only a strapdown monocular camera. PS-LOS tightly constrains lateral image error while relaxing
longitudinal image error within a safe field-of-view margin, preserving visibility while releasing
maneuverability for acceleration-intensive pursuit. Under the lifting-wing quadcopter model, PS-LOS
provides nearly 50% more available thrust near the LOS direction than conventional conic LOS
constraints. To realize LOS-only interception without direct depth measurements, a delay-compensated
state-estimation framework and a nonlinear guidance-and-control architecture are developed for
lifting-wing quadcopters. Extensive outdoor flight experiments demonstrate autonomous interception
of agile targets exhibiting large-amplitude, high-frequency, and unpredictable motion under real
wind disturbances. The proposed system achieves successful interceptions at ranges up to 138 m while
maintaining continuous visual tracking throughout the engagement. The results validate PS-LOS as a
visibility-preserving, maneuverability-aware guidance framework for long-range visual interception
of agile aerial targets.

## Key concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/most-existing|Most Existing]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0846 - Planar-Sector LOS Guidance for Interception of Agile Targets with Lifting-Wing Quadcopters]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Linkai Liu, Kun Yang, Han Zou, Chen Min, Shuli Lv, Shuai Wang, Quan Quan

