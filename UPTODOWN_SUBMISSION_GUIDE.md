# Hablamos Fácil 2.1.0 — Uptodown Submission Guide

> Note: Building the signed APK requires JDK 17, Gradle 8.7, and the Android SDK. This workspace environment does not include those tools locally, so build the APK via GitHub Actions (`.github/workflows/build-android-apk.yml`). No store acceptance can be guaranteed in advance; review every requirement in your Uptodown Developer Console before submitting.

## App Identity
- **App Name**: Hablamos Fácil
- **Package Name (`applicationId`)**: `org.facilespanol.academy2027`
- **Version Name**: `2.1.0`
- **Version Code**: `100`
- **Min / Target / Compile SDK**: 24 / 34 / 34
- **Technology**: Native Android (Kotlin + Jetpack Compose + Material 3 + Room + DataStore — zero WebView)
- **Pricing**: 100% Free, no ads, no subscriptions, no in-app purchases
- **Languages**: Arabic (الفصحى), Spanish (Español), English

## How to Build & Prepare the APK
1. Sync/push this project to GitHub (`za7723educamadridorg-hash/HABLAMOS-APK`).
2. Open the **Actions** tab and wait for **Build HablamosFacil Academy Release APK** to finish.
3. Review the job log for the real **SHA-256 hash** and signing certificate fingerprint generated during that run.
4. Download the artifact **`HablamosFacil-Academy-v2.1.0-APK.zip`**.
5. **Unzip** the downloaded archive and upload **`HablamosFacil-Academy-v2.1.0.apk`** (do not upload the `.zip` file).

## Truthful Store Description (Arabic)
**Hablamos Fácil** تطبيق أندرويد أصلي مجاني 100% لتعلّم اللغة الإسبانية من المستوى **A1** حتى **C2** مع شروحات واضحة بالعربية، بدون إعلانات وبدون اشتراكات.

أبرز المزايا الحالية في الإصدار 2.1.0:
- **خريطة الأكاديمية ثلاثية الأبعاد**: 6 عوالم متدرجة من A1 إلى C2 + ساحة الإتقان، 8 مبانٍ تعليمية تفاعلية، وبوابات ذهبية تُفتح بعد اجتياز الاختبار.
- **مناهج أصلية متكاملة**: 13 درساً أكاديمياً أصلياً (A1–C2+)، 7 حزم تعليمية محفوظة (140 درساً)، 140 قاعدة نحوية، و9 قصص متدرجة مع تمارين فهم.
- **مختبر الحياة الواقعية**: 8 مواقف عملية من إعلانات السفر والقطارات والمطاعم والعقود والمراسلات.
- **ورشة الكتابة والتصحيح**: 9 مهام كتابية مع مصحّح محلي يعرض النص الأصلي مقابل المصحّح مع شرح الأخطاء.
- **قاموس الفروق الدقيقة**: 8 مقارنات أساسية (`Ser/Estar`, `Por/Para`, `Saber/Conocer`, `Muy/Mucho` وغيرها).
- **اختبار تحديد المستوى**: 24 سؤالاً متوازناً من A1 إلى C2 مع توصية مستوى وتحليل نقاط الضعف.
- **تقييم جاد وتقدم حقيقي**: عتبة نجاح 70%، تحليل أخطاء بعد كل اختبار، وخارطة طريق أكاديمية بأرقام فعلية فقط.

## Truthful Store Description (Español)
**Hablamos Fácil** es una aplicación nativa de Android 100% gratuita, sin anuncios ni suscripciones, diseñada para aprender español desde **A1** hasta **C2** con explicaciones claras en árabe.

Incluye en la versión 2.1.0:
- Mapa interactivo 3D de la Academia con 6 mundos CEFR (A1–C2), Plaza de Maestría y 8 edificios educativos con Puertas Doradas.
- Currículo original (13 lecciones A1–C2+), 7 paquetes conservados (140 lecciones), 140 reglas de gramática y 9 historias graduadas.
- Laboratorio de la Vida Real (8 escenarios), Taller de Escritura con corrección local explicada (9 tareas) y Diccionario de Diferencias (8 pares).
- Test de Nivel real (24 preguntas) y hoja de ruta académica transparente con progreso real y exámenes con mínimo del 70%.

## Truthful Store Description (English)
**Hablamos Fácil** is a 100% free, ad-free native Android app for learning Spanish from **A1** to **C2** with Arabic explanations.

Version 2.1.0 includes:
- Interactive 3D-style Academy Map spanning 6 CEFR worlds (A1–C2), a Mastery Plaza, 8 educational buildings, and animated Golden Gates.
- Original curriculum (13 lessons A1–C2+), 7 preserved packs (140 lessons), 140 grammar rules, and 9 graded reading stories.
- Real-Life Lab (8 scenarios), Writing Workshop with local explained corrections (9 tasks), and Dictionary of Differences (8 pairs).
- Real Placement Test (24 balanced questions) and a transparent Academic Roadmap with a 70% exam pass threshold.

## Screenshot Checklist
Capture directly from the built Android APK on a phone (portrait 9:16):
1. Home screen (deep navy & gold identity, real progress, quick studio access)
2. 3D-style Academy Map with mascot and buildings
3. Golden Gate or locked building requirements dialog
4. Real-Life Lab scenario screen
5. Writing Workshop comparison (original vs. corrected)
6. Diccionario de Diferencias card
7. Quiz results with 70% threshold & error analysis
8. Academic Roadmap showing real counts

## Pre-Submission Checklist
- [ ] Verify APK opens natively (no WebView) and preserves data on update
- [ ] Verify icon (`hablamos_facil_icon`) renders crisply at 512×512
- [ ] Confirm SHA-256 fingerprint from GitHub Actions logs matches uploaded APK
- [ ] Confirm all screenshots and descriptions match the actual built app
