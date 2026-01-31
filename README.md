Student:Weerasooriya W.M.P
Registration Number: IT 23823570
Semester: Year 3 – Semester 1

Project Overview

This project contains automated test cases developed using Playwright to evaluate the accuracy, robustness, and usability of the SwiftTranslator web application.
System under test: https://www.swifttranslator.com/
Conversion: Singlish → Sinhala
Testing scope:
   Functional correctness
   Negative and edge cases
   UI behavior (real-time conversion & clearing input)
Out of scope: Backend APIs, performance testing, security testing
All test scenarios were first identified and documented in an Excel test case file (Appendix 2 template), and then automated using Playwright as required by the assignment specification.

Test Coverage Summary
    ✅ Functional Test Cases (Positive)
        Simple, compound, and complex sentences
        Past, present, and future tense
        Interrogative and imperative forms
        Positive and negative sentence structures
        Daily conversational language
        Polite and informal requests
        Word combinations and repeated words
        Joined vs segmented words
    ❌ Negative / Robustness Test Cases
        Typographical errors
        Random characters and symbols
        Excess punctuation
        Numbers-only inputs
        Slang and malformed inputs 
    🖥️ UI Test Case
        Real-time Sinhala output generation
        Clearing input clears output automatically

        
Technologies Used
    Node.js (JavaScript runtime)
    Playwright (End-to-end test automation framework)
    VS Code (Development environment)