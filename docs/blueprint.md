# **App Name**: dressThisHouse

## Core Features:

- Secure User Authentication: Implement Firebase Authentication with email/password, sign-up, sign-in, password reset, and email verification. Ensure secure access to the application.
- AI Image Transformation Studio: Allow users to upload images and transform them using AI, with options for interior styles, room type detection, furniture replacement/removal, and color scheme changes, leveraging Imagen or other AI models. Generates the changed image via an LLM tool.
- Transformation Gallery: Display a grid view of the user's previous transformations, including thumbnails, transformation type, and date, with options to filter and re-download.
- User Profile Management: Enable users to view and edit their profile information, change their password, and delete their account with appropriate confirmation dialogues. Store user data securely using Firestore.
- Contact Page with Firestore Integration: Implement a contact form that allows users to send messages. Store these messages in Firestore.
- Landing Page Hero Section: Design a hero section for non-logged-in users with a placeholder image, promotional headline, message explaining AI capabilities, and prominent call-to-action buttons.

## Style Guidelines:

- Primary color: Sage green (#8FBC8F), chosen for its calming and sophisticated association with interior design and nature.
- Background color: Light beige (#F5F5DC), offering a neutral and warm backdrop that complements the primary color.
- Accent color: Terracotta (#E2725B), providing a contrasting yet harmonious accent that adds warmth and energy. Its slightly different brightness and saturation compared to sage green assures strong contrast.
- Headline font: 'Playfair', a modern sans-serif with an elegant and high-end feel. Body text: 'PT Sans' (sans-serif) for comfortable readability in longer text blocks. Recommendation: currently only Google Fonts are supported.
- Use modern, minimalist icons representing various interior design styles and functionalities. Recommendation: currently only Google Fonts are supported.
- Implement a clean, intuitive layout that showcases the AI transformation capabilities. Ensure a responsive design that works seamlessly across desktop and mobile devices.
- Incorporate smooth transitions and loading animations to enhance user experience. Use toast notifications for actions and confirmations. Recommendation: currently only Google Fonts are supported.