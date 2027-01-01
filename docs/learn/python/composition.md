---
article_id: ARTICLE-1
title: "Composition in Python"
description: "Learn object composition in Python and how it improves flexibility, reusability and testability through practical examples."
authors:
  - arpan-saini
date: 2026-12-23
difficulty: intermediate
topic_id: python
section_id: oop
concept_id: composition
tags:
  - Python
  - OOP
  - Composition
  - Dependency Injection
comments: true
---

# Composition in Python

=== "Learn"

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

    | Inheritance              | Composition               |
    | ------------------------ | ------------------------- |
    | IS-A relationship        | HAS-A relationship        |
    | Inherits behavior        | Delegates behavior        |
    | Class-level relationship | Object-level relationship |

    ## Visual explanation

    ![Image rendering test](../../assets/articles//pythonEngineering/composition/car_engine.png)

    The Car delegates operations to the Engine
    without inheriting from it.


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

    ## Key takeaways

    - Composition combines objects to build behavior.
    - Dependency injection can improve flexibility.
    - Composition can support reusable and testable code.
    - Inheritance and composition solve different problems.

=== "Code"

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

=== "Interview"

    ## Interview questions

    {{ interview:QL-008 }}

=== "Practice"

    ## Knowledge check

    !!! question article-quiz "Which are potential benefits of composition and dependency injection?"

        1. Interchangeable components
        2. Improved testability
        3. Mandatory inheritance
        4. Reduced coupling

        **Answer:** 1, 2, 4

        **Explanation:** Composition and dependency injection promote interchangeable components, testability and reduced coupling without requiring inheritance.


    !!! question article-quiz "Which relationship best represents object composition?"

        1. IS-A relationship
        2. HAS-A relationship
        3. IS-EQUAL-TO relationship
        4. No relationship

        **Answer:** 2

        **Explanation:** Composition represents a HAS-A relationship. A car has an engine, rather than being an engine.

    ## Practice exercises

    Create an AI assistant that accepts either a mock
    LLM provider or a real provider through its constructor.

    Test its behavior using the mock provider without
    making an external API call.

## References

- [Python documentation — Classes](https://docs.python.org/3/tutorial/classes.html)
- [Python documentation — Mock objects](https://docs.python.org/3/library/unittest.mock.html)