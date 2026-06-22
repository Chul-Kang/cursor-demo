function extractEmails(members) {
    if (!Array.isArray(members)) {
        return [];
    }
    return members.map(member => member.email);
}

// RFC 5322 기반 W3C HTML5 type="email" 정규식
// 출처: https://emailregex.com/ (W3C HTML5 섹션)
const RFC5322_EMAIL_REGEX =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const MAX_EMAIL_LENGTH = 254; // RFC 5321 SMTP 최대 길이

function isValidEmail(email) {
    if (typeof email !== 'string') {
        return false;
    }
    const trimmed = email.trim();
    return (
        trimmed.length > 0 &&
        trimmed.length <= MAX_EMAIL_LENGTH &&
        RFC5322_EMAIL_REGEX.test(trimmed)
    );
}

function getValidEmails(members) {
    return extractEmails(members).filter(isValidEmail);
}

/**
 * 이메일 문자열을 정규화한다. 유효하지 않으면 null을 반환한다.
 * @param {unknown} email - 정규화할 이메일
 * @returns {string|null} 공백 제거 후 유효한 이메일, 아니면 null
 */
function normalizeEmail(email) {
    if (typeof email !== 'string') {
        return null;
    }
    const trimmed = email.trim();
    return isValidEmail(trimmed) ? trimmed : null;
}

module.exports = {
    extractEmails,
    isValidEmail,
    getValidEmails,
    normalizeEmail,
};
