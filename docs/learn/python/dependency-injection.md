---
article_id: ARTICLE-2
title: "Dependency Injection in Python: Build a Testable LLM Client"
description: "Learn how to build loosely coupled, interchangeable and testable LLM applications using dependency injection in Python, without API credentials or paid LLM services."
authors:
  - arpan-saini
date: 2027-01-01
difficulty: intermediate
topic_id: python
section_id: design-principles
concept_id: dependency-injection
tags:
  - Python
  - Dependency Injection
  - Dependency Inversion
  - Abstraction
  - Software Design
  - LLM Engineering
  - Unit Testing
  - Mocking
comments: true
---

# Dependency Injection in Python: Build a Testable LLM Client

=== "Learn"

    ## Overview

    Imagine building an application that uses a large language
    model (LLM) to classify IT support tickets. It works today,
    but tomorrow your organization needs to change the LLM
    provider.

    **There are two important key questions to answer**

    - **Would you rewrite the business logic?**
    - **How would you test that logic without repeatedly calling a paid LLM API ?**

    In this tutorial, we will transform a tightly coupled ticket
    classification service into a loosely coupled, extensible,
    and independently testable application using constructor-based
    dependency injection.

    !!! note "No API credentials required"

        Our examples use simulated LLM clients. No API credentials,
        live model calls, or paid LLM services are required.

        This is a software engineering demonstration, not a
        benchmark of real LLM classification quality.

    ## Learning objectives

    - Define a common contract for interchangeable LLM clients
      using an abstract base class.
    - Separate dependency creation from dependency usage through
      constructor injection.
    - Design a service that depends on an abstraction rather
      than a specific provider.
    - Test business logic independently of external LLM APIs
      using controlled responses and mocks.

    ## Prerequisites

    - Basic Python classes, inheritance, functions and type hints.
    - Python 3.12 or newer.
    - Basic familiarity with a terminal and pytest.

    ## Engineering problem

    ### Business context

    Organizations receive IT support tickets describing technical
    issues reported by employees or customers. These tickets
    must be classified so they can be routed to appropriate
    support teams for timely resolution.

    Consider an application that uses an LLM to analyze ticket
    descriptions. As business requirements evolve, an organization
    may need to change LLM providers based on cost, classification
    quality, response latency, data privacy or security requirements.

    ### Technical challenges

    | Challenge           | Description                                                                             |
    | ------------------- | --------------------------------------------------------------------------------------- |
    | Provider dependency | Changing providers may require modifying business components.                           |
    | Maintainability     | Provider-specific logic can increase development and maintenance effort.                |
    | Testability         | Live API tests depend on credentials, connectivity and external service availability.   |
    | Operating cost      | Repeated paid API calls during development and testing can create unnecessary expenses. |

    These challenges can increase development effort and
    regression risks.

    ### Business requirements

    | ID     | Requirement                                                                       |
    | ------ | --------------------------------------------------------------------------------- |
    | BR-001 | Accept an IT support ticket description and return its classification.            |
    | BR-002 | Support interchangeable LLM clients.                                              |
    | BR-003 | Allow new compatible LLM clients without modifying the core classification logic. |
    | BR-004 | Allow application behavior to be tested without live LLM API calls.               |

    The tutorial returns a ticket category. Assigning tickets
    to support teams and persisting them are outside its scope.

    ## Core engineering concepts

    ### Tight coupling

    Tight coupling occurs when a component depends directly on
    a specific implementation.

    If TicketService creates an OpenAI client internally,
    changing to another provider may require modifying the
    service itself.

    ### Abstraction

    Abstraction exposes essential behavior while hiding
    implementation details that callers do not need to understand.

    Our ticket service requires an operation that receives text
    and returns text. It does not need to know how an LLM
    provider communicates with its API.

    Python's abstract base class mechanism provides one way
    to express this common contract.

    ### Dependency Injection

    Dependency Injection is a design technique in which
    dependencies are supplied to a component by its caller
    or another assembler.

    Instead of deciding which LLM client to create,
    TicketService receives a compatible client through
    its constructor.

    This is known as constructor injection.

    No dependency injection framework or container is
    required for this implementation.

    ### Dependency Inversion Principle

    High-level business logic should depend on abstractions
    rather than directly depending on low-level provider
    implementations.

    Dependency Injection helps us apply this design principle
    by allowing compatible dependencies to be supplied externally.

    ### How the concepts work together

    | Engineering problem                                  | Concept              | Application                                                           |
    | ---------------------------------------------------- | -------------------- | --------------------------------------------------------------------- |
    | Combine objects without inheriting provider behavior | Composition          | TicketService holds an LLM client.                                    |
    | Standardize provider interactions                    | Abstraction          | BaseLLM describes the required operation.                             |
    | Supply an alternative provider externally            | Dependency Injection | The constructor receives an LLM client.                               |
    | Avoid direct concrete dependencies                   | Dependency Inversion | The service and provider implementations depend on a shared contract. |
    | Validate behavior without live API calls             | Test doubles         | Inject controlled responses or mock clients.                          |

    !!! tip "Remember the distinction"

        Dependency Inversion is a design principle.

        Dependency Injection is a technique for supplying dependencies.

        Composition describes how objects are combined.

        These concepts complement one another but are not interchangeable.

    ## Engineering trade-offs

    | Scenario                                         | Possible approach                                                     |
    | ------------------------------------------------ | --------------------------------------------------------------------- |
    | Disposable prototype                             | Direct integration                                                    |
    | Small application with isolated unit tests       | Simple dependency injection                                           |
    | Application with interchangeable providers       | Common contract and dependency injection                              |
    | Long-lived application with complex integrations | Explicit contracts and dependency injection at appropriate boundaries |

    Choose abstractions based on actual testing needs,
    anticipated changes and application complexity.

    Avoid introducing unnecessary layers solely because
    a design pattern exists.

    ## Resources and references

    Explore the following resources to deepen your understanding of the engineering concepts introduced in this article.

    | Resource | Learning focus |
    | --- | --- |
    | [Inversion of Control Containers and the Dependency Injection Pattern — Martin Fowler](https://martinfowler.com/articles/injection.html) | Dependency injection and inversion of control |
    | [Python — Abstract Base Classes](https://docs.python.org/3/library/abc.html) | Defining abstract classes and implementation contracts |
    | [Python — unittest.mock](https://docs.python.org/3/library/unittest.mock.html) | Mock objects and interaction testing |
    | [pytest — Assertions in Tests](https://docs.pytest.org/en/stable/how-to/assert.html) | Validating expected application behavior |


    ## Key takeaways

    - Direct dependencies on concrete LLM clients make provider
      substitution and isolated testing more difficult.
    - A common abstraction establishes a consistent integration
      contract.
    - Constructor injection separates dependency creation
      from dependency usage.
    - Dependency Inversion guides components toward shared
      abstractions.
    - Test doubles help validate application behavior without
      live LLM calls.
    - Passing unit tests does not establish real LLM
      classification accuracy.


=== "Code"


    

    ## 1. Tightly coupled implementation

    First, consider an application where TicketService directly creates its LLM dependency. Highlighted in below code
    
    Create a file named `initial_demo.py`.

    ```python hl_lines="12"
    class SimulatedOpenAILLM:
        """Simulate text generation without external API calls."""

        def generate(self, prompt: str) -> str:
            return f"Simulated OpenAI response: {prompt}"


    class TicketService:
        """Classify tickets using a specific LLM client."""

        def __init__(self) -> None:
            self.llm_client = SimulatedOpenAILLM()

        def classify_issue(self, issue_description: str) -> str:
            response = self.llm_client.generate(issue_description).lower()

            if "network" in response:
                return "Network Issue"
            elif "software" in response:
                return "Software Issue"
            elif "hardware" in response:
                return "Hardware Issue"
            else:
                return "General Inquiry"


    if __name__ == "__main__":
        ticket_service = TicketService()
        issue = "I am experiencing network connectivity issues with my router."

        print("Ticket Classification:", ticket_service.classify_issue(issue))
    ```

    Run:

    ```bash
    python initial_demo.py
    ```

    Expected output:

    ```text
    Ticket Classification: Network Issue
    ```

    !!! warning "Design limitation"

        - TicketService is responsible for creating its own LLM
        dependency and interpreting the generated response.

        - Changing the LLM provider requires modifying its
        dependency creation logic.

        - Although Python allows techniques such as patching,
        this design does not provide a direct way to inject
        an alternative client for testing.

    ### Understanding the dependency

    ![TicketService directly creates its concrete LLM dependency](../../assets/articles/pythonEngineering/dependency-injection/tight-coupling.svg)

    - The highlighted constructor statement is the source
    of tight coupling.

    - TicketService is responsible for both creating the
    dependency and implementing the business logic.

    - Switching to another LLM provider requires modifying
    the service's dependency creation logic.
    

    ## 2. Define a common LLM contract

    Create a new file named `ticket_demo.py`.

    The following implementation blocks build on this file.

    ```python
    from abc import ABC, abstractmethod


    class BaseLLM(ABC):
        """Define the common contract for LLM clients."""

        @abstractmethod
        def generate(self, prompt: str) -> str:
            """Generate text from the supplied prompt."""
    ```

    The abstract base class establishes the expected interface
    for compatible LLM clients.

    - `ABC` provides the abstract base class mechanism.
    - `@abstractmethod` declares a required operation.
    - Type annotations describe the expected input and output.

    Python does not automatically enforce type annotations
    or guarantee the semantics of generated responses.

    ## 3. Implement interchangeable LLM clients

    Append the following classes to `ticket_demo.py`.

    ```python
    class SimulatedOpenAILLM(BaseLLM):

        def generate(self, prompt: str) -> str:
            return f"Simulated OpenAI response: {prompt}"


    class SimulatedClaudeLLM(BaseLLM):

        def generate(self, prompt: str) -> str:
            return f"Simulated Claude response: {prompt}"
    ```

    Both implementations follow the same contract while
    retaining their own implementation details.

    !!! note "Abstraction alone is not enough"

        If TicketService still creates SimulatedOpenAILLM
        internally, the dependency on that concrete
        implementation remains.

    ## 4. Implement constructor injection

    Append the revised TicketService class.

    ```python
    class TicketService:
        """Classify tickets using an externally supplied LLM client."""

        def __init__(self, llm_client: BaseLLM) -> None:
            self.llm_client = llm_client

        def classify_issue(self, issue_description: str) -> str:
            response = self.llm_client.generate(issue_description).lower()

            if "network" in response:
                return "Network Issue"
            elif "software" in response:
                return "Software Issue"
            elif "hardware" in response:
                return "Hardware Issue"
            else:
                return "General Inquiry"
    ```

    ### Compare the constructors

    | Before                                   | After                                      |
    | ---------------------------------------- | ------------------------------------------ |
    | `def __init__(self):`                    | `def __init__(self, llm_client: BaseLLM):` |
    | `self.llm_client = SimulatedOpenAILLM()` | `self.llm_client = llm_client`             |

    The classification logic remains unchanged.

    Dependency creation has been separated from dependency usage.

    ## 5. Demonstrate provider interchangeability

    Complete `ticket_demo.py` with the following entry point.

    ```python
    def main() -> None:

        issue = "I am experiencing network connectivity issues with my router."

        llm_clients = {
            "OpenAI": SimulatedOpenAILLM(),
            "Claude": SimulatedClaudeLLM(),
        }

        for provider, llm_client in llm_clients.items():

            ticket_service = TicketService(llm_client)
            classification = ticket_service.classify_issue(issue)

            print(f"{provider}: {classification}")


    if __name__ == "__main__":
        main()
    ```

    Run:

    ```bash
    python ticket_demo.py
    ```

    Expected output:

    ```text
    OpenAI: Network Issue
    Claude: Network Issue
    ```

    !!! success "Provider interchangeability"

        - The same business logic works with either compatible
        client.

        - Adding another compatible provider requires its
        implementation and configuration, but does not require
        modifying the classification method.

    Python also supports dependency injection through duck typing,
    without requiring an explicit abstract base class.

    We use an ABC here to document the contract and prevent
    regular subclasses with missing abstract methods from
    being instantiated.

    ### Understanding the loosely coupled architecture

    <figure class="article-figure" markdown="1">

    ![Loosely coupled architecture using dependency injection](../../assets/articles/pythonEngineering/dependency-injection/dependency-injection.svg)

    <figcaption>Figure 2 — Loosely Coupled Architecture Using Dependency Injection</figcaption>

    </figure>

    The application entry point creates and selects a compatible LLM client.

    TicketService receives the selected client through its constructor and depends on the BaseLLM abstraction rather than a concrete LLM provider.

    ## 6. Unit testing without live LLM APIs

    Tests that depend on hosted LLM APIs can encounter
    authentication failures, service outages, rate limits,
    response variability and usage charges.

    Dependency injection allows us to supply controlled
    test responses without those external dependencies.

    With pytest installed in your Python environment,
    create `test_ticket_demo.py` alongside `ticket_demo.py`.


    ### Test using a controlled response

    ```python
    from unittest.mock import Mock

    import pytest

    from ticket_demo import BaseLLM, TicketService


    class SimulatedFakeLLM(BaseLLM):
        """Return a predefined response instead of calling an LLM."""

        def __init__(self, response: str) -> None:
            self.response = response

        def generate(self, prompt: str) -> str:
            return self.response


    @pytest.mark.parametrize(
        ("response", "expected"),
        [
            ("network connectivity issue", "Network Issue"),
            ("software installation failure", "Software Issue"),
            ("hardware malfunction", "Hardware Issue"),
            ("password reset request", "General Inquiry"),
            ("NETWORK CONNECTION LOST", "Network Issue"),
            ("", "General Inquiry"),
        ],
    )
    def test_classify_issue(response: str, expected: str) -> None:

        service = TicketService(SimulatedFakeLLM(response))

        assert service.classify_issue("Example support ticket") == expected
    ```

    Although named a fake here, this fixed-response implementation
    acts as a stub in test-double terminology.

    Parametrization executes the classification test separately
    for each of the six inputs.


    ### Verify interaction with the LLM client

    Append the following test.

    ```python
    def test_service_calls_llm_with_ticket_text() -> None:

        llm_client = Mock(spec=BaseLLM)
        llm_client.generate.return_value = "network connectivity issue"

        service = TicketService(llm_client)
        issue = "My router is disconnected."

        assert service.classify_issue(issue) == "Network Issue"

        llm_client.generate.assert_called_once_with(issue)
    ```

    This mock verifies that TicketService forwards the correct
    ticket description to the dependency exactly once.

    The mock specification restricts access to attributes exposed
    by BaseLLM, but does not enforce every type annotation
    or guarantee compatible runtime behavior.

    ## 7. Execute the tests

    ```bash
    python -m pytest -q test_ticket_demo.py
    ```

    The expected result is:

    ```text
    7 passed
    ```

    Six classification cases and one interaction test are included.

    | Test scenario                 | Expected classification              |
    | ----------------------------- | ------------------------------------ |
    | Network connectivity issue    | Network Issue                        |
    | Software installation failure | Software Issue                       |
    | Hardware malfunction          | Hardware Issue                       |
    | Password reset request        | General Inquiry                      |
    | Uppercase network response    | Network Issue                        |
    | Empty response                | General Inquiry                      |
    | Verify LLM interaction        | Called exactly once with ticket text |

    ## 8. What are we actually testing?

    | Software unit testing                     | LLM evaluation                                     |
    | ----------------------------------------- | -------------------------------------------------- |
    | Uses controlled test responses            | Uses actual model responses on representative data |
    | Validates business logic and interactions | Measures classification quality                    |
    | Requires no live LLM API calls            | May require model access and usage costs           |
    | Demonstrated in this tutorial             | Outside the tutorial scope                         |

    !!! warning "Production considerations"

        - The tutorial intentionally uses keyword-based classification.

        - Its classification priority is network, software,
        hardware, and then general inquiry.

        - It cannot reliably interpret negation, ambiguity
        or multiple simultaneous issues.

        - A production implementation requires explicit
        response validation, failure handling, appropriate
        security controls and separate model evaluation.

        - Passing unit tests does not prove that a real LLM
        can accurately classify unfamiliar support tickets.

    ### Understanding the unit testing architecture

    <figure class="article-figure" markdown="1">

    ![Unit testing architecture using dependency injection](../../assets/articles/pythonEngineering/dependency-injection/unit-testing-dependency-injection.svg)

    <figcaption>Figure 3 — Unit Testing Using Dependency Injection</figcaption>

    </figure>

    By injecting a fake LLM implementation into `TicketService`, we can independently test its business logic without relying on an external LLM provider.
    
    ## Run the complete implementation

    The complete modular implementation of this tutorial is available in TheAgenticGuru's open-source AI Engineering repository.

    [View source code on GitHub](https://github.com/theagenticguru/theagenticguru-ai-engineering/tree/main/tutorials/pythonsoftwareengineering/tag-2027-001-dependency-injection-llm-client){ .md-button .md-button--primary }

    ### Clone the repository

    ```bash
    git clone https://github.com/theagenticguru/theagenticguru-ai-engineering.git
    ```

    Navigate to the tutorial directory:

    ```bash
    cd theagenticguru-ai-engineering/tutorials/pythonsoftwareengineering/tag-2027-001-dependency-injection-llm-client
    ```

    ### Install dependencies

    ```bash
    uv sync --locked
    ```

    ### Run the application

    ```bash
    uv run --locked python src/main.py
    ```

    ### Execute unit tests

    ```bash
    uv run --locked pytest
    ```

    !!! tip "Extend your learning"

        Use this implementation as the starting point for the exercises in the Practice tab. Experiment with alternative LLM clients, dependency injection and additional unit tests.

=== "Interview"

    ## Interview questions

    {{ interview:QL-007 }}

    {{ interview:QL-008 }}

    ## Scenario-based interview preparation

    Consider an AI application that directly depends on a
    specific LLM provider.

    Explain how you would redesign the application to support
    interchangeable providers and independent unit testing.

    Your explanation should cover:

    - Tight coupling and its limitations.
    - Abstraction and common interfaces.
    - Constructor-based dependency injection.
    - Dependency Inversion Principle.
    - Test doubles and isolated unit testing.
  

=== "Practice"

    ## Knowledge check

    !!! question article-quiz "Does declaring an LLM client as BaseLLM eliminate concrete coupling if TicketService still creates SimulatedOpenAILLM internally?"

        1. Yes, because type annotations eliminate concrete dependencies.
        2. No, because the service still creates a concrete implementation.
        3. Yes, because BaseLLM is an abstract class.
        4. No, because Python does not support abstraction.

        **Answer:** 2

        **Explanation:** A type annotation does not eliminate the dependency on a concrete class. The service still controls dependency creation. Constructor injection moves that responsibility outside the service.

    !!! question article-quiz "Is an abstract base class mandatory for implementing dependency injection in Python?"

        1. Yes, every injected dependency must inherit from ABC.
        2. Yes, dependency injection requires abstract methods.
        3. No, compatible behavior can also be provided through duck typing.
        4. No, because dependency injection does not require compatible interfaces.

        **Answer:** 3

        **Explanation:** Dependency injection is a technique for supplying dependencies externally. Python supports compatible objects through duck typing without requiring an explicit abstract base class.

    !!! question article-quiz "Which are potential benefits of constructor-based dependency injection?"

        1. Independent unit testing.
        2. Easier substitution of compatible LLM providers.
        3. Guaranteed accuracy of real LLM responses.
        4. Separation of dependency creation from business logic.

        **Answer:** 1, 2, 4

        **Explanation:** Constructor injection improves testability, provider flexibility and separation of responsibilities. It does not guarantee the quality or accuracy of responses generated by a real LLM.

    !!! question article-quiz "Does a successful unit test using a simulated LLM establish the classification accuracy of a real LLM?"

        1. Yes, because the simulated client implements BaseLLM.
        2. Yes, because all unit tests passed.
        3. No, because real model accuracy requires separate evaluation.
        4. No, because simulated clients cannot be used for unit testing.

        **Answer:** 3

        **Explanation:** Unit tests with controlled responses validate application behavior. Evaluating a real LLM requires representative inputs, expected labels and appropriate evaluation metrics.

    ## Hands-on exercise

    ### Extend the Ticket Classification Service

    Create a new LLM client named `FixedHardwareLLM`
    that implements the BaseLLM contract and always
    returns the following response:

    `hardware malfunction`

    ### Requirements

    1. Create the new LLM implementation.
    2. Inject an instance into TicketService.
    3. Submit an example ticket description.
    4. Verify that the result is Hardware Issue.
    5. Write a unit test to validate this behavior.

    ### Constraints

    - Do not modify the TicketService class.
    - Do not make external API calls.
    - Do not use API credentials or paid LLM services.
    - Follow the existing BaseLLM contract.

    ### Expected output

    Hardware Issue

    ### Success criteria

    - The new implementation follows the common interface.
    - The existing service works without modification.
    - The expected classification is returned.
    - The new unit test passes.
    - No external LLM service is required.

    !!! tip "Think like a software engineer"

        If introducing a compatible LLM implementation requires
        modifying TicketService, reconsider how the dependency
        is being supplied to the service.