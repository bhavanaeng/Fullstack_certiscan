function extractCertificateDetails(text) {

    const details = {
        candidateName: "",
        registerNumber: "",
        examYear: "",
        totalMarks: "",
        percentage: ""
    };

    // Extract student name
    const nameMatch = text.match(
        /Name\s*[:\-]\s*(.*?)\s+(?:Father'?s?\s*Name|Mother'?s?\s*Name)/i
    );

    if (nameMatch) {
        details.candidateName = nameMatch[1]
            .replace(/[^a-zA-Z\s.]/g, "")
            .trim();
    }

    // Extract register number
    const registerMatch = text.match(
        /Register\s*No\.?\s*[:.]?\s*([A-Z0-9/-]+)/i
    );

    if (registerMatch) {
        details.registerNumber = registerMatch[1];
    }

    // Extract examination year
    const yearMatch = text.match(/\b(19|20)\d{2}\b/);

    if (yearMatch) {
        details.examYear = yearMatch[0];
    }

    // Extract percentage
    const percentageMatch = text.match(
        /(\d{1,3}(?:\.\d{1,2})?)\s*%/
    );

    if (percentageMatch) {
        details.percentage = percentageMatch[1] + "%";
    }

    // Extract total marks written in words
    const marksMatch = text.match(
        /\b(FIVE\s+HUNDRED\s+[A-Z\s]+?)\s*\(/i
    );

    if (marksMatch) {
        details.totalMarks = marksMatch[1].trim();
    }

    return details;
}

module.exports = extractCertificateDetails;