---
doc_type: short
full_text: sources/0518 - ScheduleStream - Temporal Planning with Samplers for GPU-Accelerated Multi-Arm Task and Motion Planning & Scheduling.md
---

# 0518. ScheduleStream: Temporal Planning with Samplers for GPU-Accelerated Multi-Arm Task and Motion Planning & Scheduling

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ScheduleStream: Temporal Planning with Samplers for GPU-Accelerated Multi-Arm Task and Motion Planning & Scheduling
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.04758v2
- PDF: https://arxiv.org/pdf/2511.04758v2

## Abstract-backed summary

Bimanual and humanoid robots are appealing because of their human-like ability to leverage multiple
arms to efficiently complete tasks. However, controlling multiple arms at once is computationally
challenging due to the growth in the hybrid discrete-continuous action space. Task and Motion
Planning (TAMP) algorithms can efficiently plan in hybrid spaces but generally produce plans, where
only one arm is moving at a time, rather than schedules that allow for parallel arm motion. In order
to extend TAMP to produce schedules, we present ScheduleStream, the first general-purpose framework
for planning & scheduling with sampling operations. ScheduleStream models temporal dynamics using
hybrid durative actions, which can be started asynchronously and persist for a duration that's a
function of their parameters. We propose domain-independent algorithms that solve ScheduleStream
problems without any application-specific mechanisms. We apply ScheduleStream to Task and Motion
Planning & Scheduling (TAMPAS), where we use GPU acceleration within samplers to expedite planning.
We compare ScheduleStream algorithms to several ablations in simulation and find that they produce
more efficient solutions. We demonstrate ScheduleStream on several real-world bimanual robot tasks
at https://schedulestream.github.io.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0518 - ScheduleStream - Temporal Planning with Samplers for GPU-Accelerated Multi-Arm Task and Motion Planning & Scheduling]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Caelan Garrett, Fabio Ramos

