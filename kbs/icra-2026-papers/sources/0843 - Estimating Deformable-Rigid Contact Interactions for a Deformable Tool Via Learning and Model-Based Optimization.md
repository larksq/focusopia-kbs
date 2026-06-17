---
doc_type: source
venue: ICRA 2026
paper_index: 843
---

# 0843. Estimating Deformable-Rigid Contact Interactions for a Deformable Tool Via Learning and Model-Based Optimization

## Provenance

- arXiv: http://arxiv.org/abs/2505.10884v1
- PDF: https://arxiv.org/pdf/2505.10884v1
- Authors: Mark Van der Merwe, Miquel Oller, Dmitry Berenson, Nima Fazeli
- Local PDF: not downloaded

## Linked summary

- [[summaries/0843 - Estimating Deformable-Rigid Contact Interactions for a Deformable Tool Via Learning and Model-Based Optimization]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/manipulation-requires|Manipulation Requires]]

## Abstract

Dexterous manipulation requires careful reasoning over extrinsic contacts. The prevalence of
deforming tools in human environments, the use of deformable sensors, and the increasing number of
soft robots yields a need for approaches that enable dexterous manipulation through contact
reasoning where not all contacts are well characterized by classical rigid body contact models.
Here, we consider the case of a deforming tool dexterously manipulating a rigid object. We propose a
hybrid learning and first-principles approach to the modeling of simultaneous motion and force
transfer of tools and objects. The learned module is responsible for jointly estimating the rigid
object's motion and the deformable tool's imparted contact forces. We then propose a Contact
Quadratic Program to recover forces between the environment and object subject to quasi-static
equilibrium and Coulomb friction. The results is a system capable of modeling both intrinsic and
extrinsic motions, contacts, and forces during dexterous deformable manipulation. We train our
method in simulation and show that our method outperforms baselines under varying block geometries
and physical properties, during pushing and pivoting manipulations, and demonstrate transfer to real
world interactions. Video results can be found at https://deform-rigid-contact.github.io/.

