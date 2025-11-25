# Application Requirements & Flow Analysis

Here is a clean, complete, production-ready prompt that you can use in any no-code/AI builder (Bubble, FlutterFlow AI, Make.com, Zapier AI, etc.) to auto-generate your full application.

You can copy–paste this as it is.


---

✅ FINAL MASTER PROMPT (FULL REQUIREMENTS)

Build a single-page greeting-generator web application with the following complete requirements:


---

1. User Access

The application must support:

Logged-in users

Guest users (no signup required)


Guest users must be able to:

Generate greetings

Send greetings immediately

Schedule greetings (same as logged-in users)


If user sends a greeting immediately, after successful sending:

Show a success popup

Then show another popup:
“Do you want to schedule this message automatically?”




---

2. Input Form

On the single page, provide:

Field: Recipient Email address OR WhatsApp number

Field: Greeting Message (free text)

dropdown: Translate: It can have Tamil, Hindi,Telugu,Malayam languages option as drop down

dropdown: Greeting type (Birthday, Anniversary, Congratulations, Others)

Buttons:

Generate Greeting

Send Now

Schedule




---

3. Auto Greeting Type Detection

If the user does not choose greeting type, detect it automatically based on keywords:

“birthday”, “HBD”, “bday” → Birthday

“anniversary” → Anniversary

“congrats”, “congratulations” → Congratulations

Otherwise → General Greeting



---

4. Image Generation

When generating an image:

Select background automatically based on greeting type

Birthday → balloons, cake, confetti

Anniversary → hearts, red theme

Congratulations → trophy, stars

Others → clean pastel gradient


Generate a greeting card image that includes:

The message text written beautifully on the background in the language choosen from translate dropdown

A small footer at the bottom: “Generated using <APPLICATION_NAME>”


The application name should be editable in settings.



---

5. Sending Options

Users should be able to send the generated greeting via:

Email

Attach or embed the generated image.


WhatsApp

Use WhatsApp Cloud API.

Send the generated image URL along with the greeting message.



---

6. Scheduling Features

Users (including guest users) should be able to schedule the greeting:

One time

Specify date & time


Recurring

Every year

Every month

Every week

Every 2 days

Every 5 hours

Custom intervals (hours/days/months)



Store:

Message

Recipient

Greeting type

Generated image

Next run timestamp

Repetition frequency


The system must:

Send the greeting automatically at the scheduled times

Regenerate and resend future messages if required

Update next run timestamp after each send



---

7. Trial Mode (100 Users Only)

Only first 100 registered users can sign up.

If 100 users already exist:

Block new registrations

Show message:
“Trial limit reached. New registrations are closed.”



Guest users have no limit.


---

8. User Interface Requirements

Single-page layout with sections:

1. Header – App logo + Login/Logout


2. Greeting Generator – Input fields + Generate button


3. Preview Section – Show generated image


4. Action Buttons – Send Now & Schedule


5. Popup Messages

Success message after sending

Prompt to schedule after sending




All operations (sending, scheduling, generating images) must show proper success/error notifications.


---

9. Tech/Automation Requirements

(For no-code platforms)

Use OpenAI Image API (or equivalent) for image generation.

Use WhatsApp Cloud API for WhatsApp messaging.

Use SendGrid or system email for sending emails.

Use platform’s task scheduler to run recurring jobs.

Use database to store users, guest sessions, schedules, and generated images.




## Open Points Clarification

Before proceeding with the implementation, here are the clarifications regarding the "No-Code" vs "React Frontend" implementation details:

1.  **Backend Dependencies**: The prompt requests WhatsApp Cloud API and SendGrid. As this is a pure Frontend React application, we will:
    *   **Mock Email Sending**: Show a success animation and log the payload.
    *   **WhatsApp**: Use the `wa.me` deep link protocol to open WhatsApp Web with the message and image URL pre-filled (pure frontend approach).
    *   **Scheduling**: We will use `localStorage` to persist "Scheduled Jobs" and a `setInterval` hook to simulate a background worker checking for due dates within the open browser session.

2.  **Trial Mode**: We will simulate the "100 user limit" using `localStorage`.

3.  **Image Generation**: We will use Google or other fast and cheap modal to generate the greeting cards dynamically.And the input message should also get translated and then added to the image.

## User Flow

1.  **Landing**: User arrives at the "Srargly Greetings" single page.
    *   *Check*: Is Trial Limit reached? (If yes, disable Sign Up).
2.  **Authentication**:
    *   **Guest**: Can proceed immediately.
    *   **Login**: Access saved preferences/history.
3.  **Greeting Creation**:
    *   User enters Recipient (Email/Phone).
    *   User enters Message.
    *   User selects Type OR App auto-detects via Gemini NLP.
4.  **Generation**:
    *   Click "Generate".
    *   App calls Gemini API to create an image based on the prompt logic (e.g., "Birthday" -> Balloons).
5.  **Review**:
    *   User sees the generated image card.
6.  **Action**:
    *   **Send Now**: Triggers WhatsApp/Email mock. -> **Success Popup** -> **Prompt to Schedule**.
    *   **Schedule**: Opens configuration (Frequency, Date). -> **Saved to Schedule List**.

## Aesthetic Requirements
*   **System Text**: Black/Dark Grey Serif (Visual hierarchy).
*   **User Input**: Greenish Shade (`#4A6741`).
*   **Vibe**: Vintage, paper-like, clean, minimal.

