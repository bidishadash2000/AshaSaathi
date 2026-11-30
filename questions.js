// The questions Saathi asks aloud, in three languages.
import { L } from "./config";

export const QN = {
  name: L("What is her name?", "उनका नाम बताइए।", "ಅವರ ಹೆಸರು ಹೇಳಿ."),
  age: L("How old is she?", "उनकी उम्र कितनी है?", "ಅವರ ವಯಸ್ಸು ಎಷ್ಟು?"),
  village: L("Which village?", "कौन सा गाँव?", "ಯಾವ ಊರು?"),
  taluk: L("Which taluk?", "कौन सा तालुक?", "ಯಾವ ತಾಲೂಕು?"),
  phone: L("What is the phone number?", "फ़ोन नंबर बताइए।", "ಫೋನ್ ನಂಬರ್ ಹೇಳಿ."),
  lmp: L(
    "What was the first day of her last period?",
    "अंतिम माहवारी का पहला दिन कौन सा था?",
    "ಕೊನೆಯ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನ ಯಾವುದು?",
  ),
  regDate: L(
    "What is the registration date? You can say today.",
    "पंजीकरण की तारीख क्या है? आप आज भी कह सकती हैं।",
    "ನೋಂದಣಿ ದಿನಾಂಕ ಯಾವುದು? ಇಂದು ಎಂದೂ ಹೇಳಬಹುದು.",
  ),
  history: L(
    "Any health or pregnancy history? Say no if none.",
    "कोई स्वास्थ्य या गर्भ का इतिहास? न हो तो नहीं कहिए।",
    "ಆರೋಗ್ಯ ಅಥವಾ ಗರ್ಭದ ಇತಿಹಾಸ ಇದೆಯೇ? ಇಲ್ಲದಿದ್ದರೆ ಇಲ್ಲ ಎನ್ನಿ.",
  ),
  family: L(
    "Any family health history? Say no if none.",
    "परिवार में कोई बीमारी? न हो तो नहीं कहिए।",
    "ಕುಟುಂಬದಲ್ಲಿ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ ಇದೆಯೇ? ಇಲ್ಲದಿದ್ದರೆ ಇಲ್ಲ ಎನ್ನಿ.",
  ),
  anm: L("Which ANM or health centre?", "कौन सी ANM या स्वास्थ्य केंद्र?", "ಯಾವ ANM ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರ?"),
  motherName: L("What is the mother’s name?", "माँ का नाम बताइए।", "ತಾಯಿಯ ಹೆಸರು ಹೇಳಿ."),
  babyName: L(
    "What is the baby’s name? Say no if not named yet.",
    "शिशु का नाम बताइए। अभी नाम न हो तो नहीं कहिए।",
    "ಮಗುವಿನ ಹೆಸರು ಹೇಳಿ. ಇನ್ನೂ ಹೆಸರಿಡದಿದ್ದರೆ ಇಲ್ಲ ಎನ್ನಿ.",
  ),
  birthDate: L("When was the baby born?", "बच्चा कब पैदा हुआ?", "ಮಗು ಯಾವಾಗ ಹುಟ್ಟಿತು?"),
  birthPlace: L(
    "Was the baby born at home or in hospital?",
    "बच्चा घर पर हुआ या अस्पताल में?",
    "ಮಗು ಮನೆಯಲ್ಲಿ ಹುಟ್ಟಿತೇ ಅಥವಾ ಆಸ್ಪತ್ರೆಯಲ್ಲೇ?",
  ),
  birthWt: L("What was the birth weight in kilos?", "जन्म के समय वज़न कितने किलो था?", "ಹುಟ್ಟಿದಾಗ ತೂಕ ಎಷ್ಟು ಕೆಜಿ?"),
  notes: L(
    "Anything else to note? Say no if nothing.",
    "और कुछ लिखना है? न हो तो नहीं कहिए।",
    "ಬೇರೆ ಏನಾದರೂ ಬರೆಯಬೇಕೇ? ಇಲ್ಲದಿದ್ದರೆ ಇಲ್ಲ ಎನ್ನಿ.",
  ),
};
