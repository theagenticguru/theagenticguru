---
title: "Composition in Python"
description: "Learn object composition in Python and how it improves flexibility, reusability and testability through practical examples."
authors:
  - Arpan Saini
date: 2026-12-23
difficulty: Intermediate
tags:
  - Python
  - OOP
  - Composition
  - Dependency Injection
comments: true
---

# Composition in Python

**Author:** Arpan Saini

**Difficulty:** Intermediate

## Learning objectives

- Understand object composition.
- Differentiate composition from inheritance.
- Build flexible applications using interchangeable components.

## Prerequisites

- Python classes and objects.
- Constructors and instance methods.
- Basic object-oriented programming.

## Introduction

Composition is an object-oriented design technique
that builds behavior by combining objects rather
than inheriting their implementation.

For example, a car contains an engine. The car
delegates engine-related behavior to the engine.

## Core concepts

| Inheritance | Composition |
|---|---|
| IS-A relationship | HAS-A relationship |
| Inherits behavior | Delegates behavior |
| Class-level relationship | Object-level relationship |

## Visual explanation

```text
Car
 |
 +-- Engine
      |
      +-- start()
```

The Car uses Engine to perform an operation without
inheriting from the Engine class.

## Practical implementation

### Basic composition

```python
class Engine:
    def start(self):
        return "Engine started"


class Car:
    def __init__(self):
        self.engine = Engine()

    def drive(self):
        return self.engine.start()


print(Car().drive())
```

Output:

```text
Engine started
```

### Flexible composition with dependency injection

Instead of creating the engine inside Car,
we can supply it through the constructor.

```python
class PetrolEngine:
    def start(self):
        return "Petrol engine started"


class ElectricEngine:
    def start(self):
        return "Electric engine started"


class Car:
    def __init__(self, engine):
        self.engine = engine

    def drive(self):
        return self.engine.start()


print(Car(PetrolEngine()).drive())
print(Car(ElectricEngine()).drive())
```

Output:

```text
Petrol engine started
Electric engine started
```

The Car class remains unchanged when we supply
different compatible engine implementations.

Externally supplied objects may represent aggregation
rather than strict composition, depending on ownership
and lifecycle.

## Real-world use cases

- Interchangeable LLM providers in AI applications.
- Database connection management.
- Payment processing strategies.
- Notification services.
- Reusable agent components.

## Common mistakes and best practices

- Avoid unnecessary inheritance.
- Keep components focused on their responsibilities.
- Prefer dependency injection when components
  need to be interchangeable.
- Do not introduce unnecessary abstractions.

## Interview questions

- What is composition in Python?
- How does composition differ from inheritance?
- How does dependency injection improve testability?

See [QL-008 — Composition](../../interview/questions/QL-008.md).

## Practice exercises

Create an AI assistant that accepts either a mock
LLM provider or a real provider through its constructor.

Test its behavior using the mock provider without
making an external API call.

## Key takeaways

- Composition combines objects to build behavior.
- Dependency injection can improve flexibility.
- Composition can support reusable and testable code.
- Inheritance and composition solve different problems.

## References

- [Python documentation — Classes](https://docs.python.org/3/tutorial/classes.html)
- [Python documentation — Mock objects](https://docs.python.org/3/library/unittest.mock.html)
