function extractEmails(members) {
    if (!Array.isArray(members)) {
        return [];
    }
    return members.map(member => member.email);
}

// RFC 5322 addr-spec 정규식 (quoted local-part, domain-literal/IP 지원)
// 출처: https://emailregex.com/ (RFC 5322 Official Standard)
// IP 옥텟 선행 0 버그 수정: https://stackoverflow.com/questions/201323/how-can-i-validate-an-email-address-using-a-regular-expression
// 명세: https://datatracker.ietf.org/doc/html/rfc5322
const RFC5322_EMAIL_REGEX =
    /^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(?:2(?:5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(?:2(?:5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/i;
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
