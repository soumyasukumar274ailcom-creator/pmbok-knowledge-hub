# PMBOK Guide Interactive Hub - Use Cases & System Validation Report

This report outlines the core functional **Use Cases** of the PMBOK Guide Interactive Hub, detailing the interactions, preconditions, workflows, and system responses. These models represent standard validation checks to confirm the application operates reliably.

---

## 📋 System Architecture & Preconditions
1. **Host Environment**: The platform operates as a self-contained client-side single-page application (SPA).
2. **Local Storage**: The application requires local storage support enabled in the web browser to persist streaks, high scores, custom case studies, and video watch states.
3. **External CDNs**: Requires an active internet connection to load the Font Awesome icons and render YouTube cover thumbnails or play embedded streams.

---

## 🛠️ Functional Use Cases

### UC-1: Explore PMBOK 7th Principles & Performance Domains
- **Actor**: PMP Candidate / Project Manager
- **Goal**: Learn the 12 Principles and 8 Domains of the 7th Edition.
- **Workflow**:
  1. Actor clicks **"Core Principles"** in the collapsible sidebar navigation.
  2. The system loads a tabbed dashboard default-active on **"12 Principles"**.
  3. Actor toggles the tab to **"8 Performance Domains"**; the system hides the principles and animates the domain grid.
  4. Actor clicks the checkmark icon (`✓`) in the upper-right corner of a principle card (e.g., *Tailoring*).
- **System Response**:
  - The checked card transitions into a glowing emerald background indicating mastery.
  - The system increments the global mastered count, increases the Sidebar progress bar percentage, updates the dashboard stats, and increments the daily study streak in local storage.

---

### UC-2: Mapping Processes & Navigating ITTO Flows
- **Actor**: PMP Candidate
- **Goal**: Understand the 49 classic processes from the PMBOK 6th Edition and review their Inputs, Tools, and Outputs (ITTOs).
- **Workflow**:
  1. Actor clicks **"Process Groups"** in the sidebar.
  2. The system draws the **5x10 Process Matrix** containing all 49 process badges at their exact KA/PG intersections.
  3. Actor clicks on the **"Develop Schedule"** process badge.
- **System Response**:
  - The system automatically triggers the Single Page Router, navigates to the **"ITTO Explorer"** page, highlights the process in the sidebar directory, and renders a dynamic three-column node diagram mapping the precise Inputs, Tools & Techniques, and Outputs of the process.

---

### UC-3: Active Study with Flashcards & Quiz Simulator
- **Actor**: Student preparing for mock testing.
- **Goal**: Memorize terms using 3D flipcards and evaluate recall with situational multiple-choice PMP tests.
- **Workflow**:
  1. Actor navigates to the **"Active Learning"** page.
  2. **Flashcards**: Actor clicks the active term card. The card performs a 3D flip animation, revealing the definition. Actor cycles through cards using the left/right arrow icons.
  3. **PMP Quiz**: Actor reads the situational PMP-style question, reviews 4 choices, and clicks an option.
- **System Response**:
  - If correct, the option button transitions into a green success state, increments the score, and appends a detailed **PMP Key Concept** explaining the theoretical rationale.
  - If incorrect, the clicked button turns red, and the correct option is highlighted in green with its rationale.
  - Clicking **"Next Question"** advances the slide. On the 5th slide, the system aggregates the final score, compares it to the local high score, and registers a success checklist if a new peak is achieved.

---

### UC-4: Dynamic Case Studies Management (CRUD)
- **Actor**: Educator / Project Lead
- **Goal**: Create, edit, and delete real-world scenario studies.
- **Workflow**:
  1. Actor navigates to the **"Case Studies"** tab.
  2. Actor clicks **"Add Case Study"** to launch a glassmorphism modal form.
  3. Actor fills in the Title, Topic Mapping, Author, Problem Statement, Applied Methodology, and Outcomes, then clicks **"Save Case Study"**.
- **System Response**:
  - The system validates the inputs, serializes the new case study, appends it to `state.caseStudies`, saves it to local storage, closes the modal, and renders the new case study card on the grid.
  - Actor can click **"Edit"** (pencil icon) to reopen the modal pre-filled with the card details, update fields, and click **"Save Changes"** to modify the card.
  - Actor can click **"Delete"** (trash can icon), which prompts a confirmation window, removes the item, and refreshes the grid.

---

### UC-5: Portable Case Studies Backup & Restore (JSON Portability)
- **Actor**: Educator / Lead Administrator
- **Goal**: Export customized project scenario databases or restore them from backup.
- **Workflow**:
  1. **Backup**: Actor clicks **"Backup"** in the Case Studies header.
     - *Response*: The system compiles the current case studies database into a formatted JSON string, attaches it to an invisible anchor element, and downloads a local file named `pmbok_case_studies_backup.json` to the actor's system.
  2. **Restore**: Actor clicks **"Restore"** and uploads a previously exported JSON backup.
     - *Response*: The system parses the JSON array, verifies that it is a valid format, prompts a confirmation dialog warning of overwriting, updates `state.caseStudies`, saves it to local storage, and dynamically updates all case study cards and dropdown filter elements.

---

### UC-6: Media Library YouTube Integration
- **Actor**: Visual Learner
- **Goal**: Insert custom training videos and watch them inline.
- **Workflow**:
  1. Actor navigates to **"Knowledge Library"** and remains on the default **"Video Masterclasses"** tab.
  2. Actor clicks **"Add Video Guide"**, fills in the title, channel, duration, and pastes a YouTube URL (e.g. `https://www.youtube.com/watch?v=2gmCr40uT4U`), then clicks **"Add Video"**.
  3. Actor clicks **"Mark Watched"** on the card.
  4. Actor clicks the video card thumbnail.
- **System Response**:
  - The system uses regular expression matches to auto-extract the 11-character YouTube video ID (`2gmCr40uT4U`), pre-populates a card, fetches the high-quality YouTube thumbnail, and saves it.
  - The watch badge toggles into a green checkmark state and updates count metrics.
  - Clicking the thumbnail opens a dark glassmorphism modal player containing the embedded iframe, executing the video inline inside the workspace.

---

### UC-7: Academic Case Studies & Multi-Link Redirection
- **Actor**: Researcher / Graduate Student
- **Goal**: Explore rigorous academic case studies from MIT, Stanford, and Oxford.
- **Workflow**:
  1. Actor clicks **"Knowledge Library"** in the sidebar and switches to the **"Academic Case Studies"** tab.
  2. Actor clicks **"MIT Sloan"** or **"Oxford Saïd"** to filter the 20-list database.
  3. Actor reviews the real-life examples and open-source study summaries on the cards.
  4. Actor clicks one of the custom-labeled reference links (e.g. *SSRN Academic Abstract*, *Taylor & Francis Review*).
- **System Response**:
  - The system dynamically filters the cards based on the selected university.
  - Clicking any of the reference links executes a secure outbound redirection, opening the target university research paper or publication directly in a new browser tab (`target="_blank"`), leaving the study workspace active in the background.

---

### UC-8: Global Workspace Search
- **Actor**: Student looking for a specific concept
- **Goal**: Query the entire platform for a term (e.g., "EVM" or "Tailoring").
- **Workflow**:
  1. Actor types "EVM" into the top navigation search bar.
- **System Response**:
  - The system automatically triggers the global search engine on every keystroke, overrides the current page view with the **"Search Results"** panel, and runs indexes across Principles, Domains, Processes, ITTO nodes, Case Studies, and the 20 Academic Library articles.
  - It renders search cards matching the query (e.g., *EVM Flashcard, Measurement Performance Domain, Cost Control Process, NiksProjects EVM Video*), outlining exactly what category they match, and allows the actor to click any result to jump directly to that study view.
