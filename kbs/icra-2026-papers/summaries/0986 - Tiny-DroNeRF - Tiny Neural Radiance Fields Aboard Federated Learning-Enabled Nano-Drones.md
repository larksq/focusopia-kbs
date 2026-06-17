---
doc_type: short
full_text: sources/0986 - Tiny-DroNeRF - Tiny Neural Radiance Fields Aboard Federated Learning-Enabled Nano-Drones.md
---

# 0986. Tiny-DroNeRF: Tiny Neural Radiance Fields Aboard Federated Learning-Enabled Nano-Drones

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Tiny-DroNeRF: Tiny Neural Radiance Fields Aboard Federated Learning-Enabled Nano-Drones
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.01850v1
- PDF: https://arxiv.org/pdf/2603.01850v1

## Abstract-backed summary

Sub-30g nano-sized aerial robots can leverage their agility and form factor to autonomously explore
cluttered and narrow environments, like in industrial inspection and search and rescue missions.
However, the price for their tiny size is a strong limit in their resources, i.e., sub-100 mW
microcontroller units (MCUs) delivering $\sim$100 GOps/s at best, and memory budgets well below 100
MB. Despite these strict constraints, we aim to enable complex vision-based tasks aboard
nano-drones, such as dense 3D scene reconstruction: a key robotic task underlying fundamental
capabilities like spatial awareness and motion planning. Top-performing 3D reconstruction methods
leverage neural radiance fields (NeRF) models, which require GBs of memory and massive computation,
usually delivered by high-end GPUs consuming 100s of Watts. Our work introduces Tiny-DroNeRF, a
lightweight NeRF model, based on Instant-NGP, and optimized for running on a GAP9 ultra-low-power
(ULP) MCU aboard our nano-drones. Then, we further empower our Tiny-DroNeRF by leveraging a
collaborative federated learning scheme, which distributes the model training among multiple
nano-drones. Our experimental results show a 96% reduction in Tiny-DroNeRF's memory footprint
compared to Instant-NGP, with only a 5.7 dB drop in reconstruction accuracy. Finally, our federated
learning scheme allows Tiny-DroNeRF to train with an amount of data otherwise impossible to keep in
a single drone's memory, increasing the overall reconstruction accuracy. Ultimately, our work
combines, for the first time, NeRF training on an ULP MCU with federated learning on nano-drones.

## Key concepts

- [[concepts/has-enabled|Has Enabled]]
- [[concepts/have-enabled|Have Enabled]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/neural-network|Neural Network]]

## Source note

- [[sources/0986 - Tiny-DroNeRF - Tiny Neural Radiance Fields Aboard Federated Learning-Enabled Nano-Drones]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ilenia Carboni, Elia Cereda, Lorenzo Lamberti, Daniele Malpetti, Francesco Conti, Daniele Palossi

