---
doc_type: source
venue: ICRA 2026
paper_index: 754
---

# 0754. CASSR: Continuous A-Star Search through Reachability for Real Time Footstep Planning

## Provenance

- arXiv: http://arxiv.org/abs/2603.02989v2
- PDF: https://arxiv.org/pdf/2603.02989v2
- Authors: Jiayi Wang, Steve Tonneau
- Local PDF: not downloaded

## Linked summary

- [[summaries/0754 - CASSR - Continuous A-Star Search through Reachability for Real Time Footstep Planning]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Abstract

Footstep planning involves a challenging combinatorial search. Traditional A* approaches require
discretising reachability constraints, while Mixed-Integer Programming (MIP) supports continuous
formulations but quickly becomes intractable, especially when rotations are included. We present
CASSR, a novel framework that recursively propagates convex, continuous formulations of a robot's
kinematic constraints within an A* search. Combined with a new cost-to-go heuristic based on the EPA
algorithm, CASSR efficiently plans contact sequences of up to 30 footsteps in under 125 ms.
Experiments on biped locomotion tasks demonstrate that CASSR outperforms traditional discretised A*
by up to a factor of 100, while also surpassing a commercial MIP solver. These results show that
CASSR enables fast, reliable, and real-time footstep planning for biped robots.

