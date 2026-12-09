class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }

        const frequency = new Map();

        for (let i = 0; i < s.length; i++) {
            const char = s[i];

            frequency.set(
                char,
                (frequency.get(char) || 0) + 1
            );
        }

        for (let i = 0; i < t.length; i++) {
            const char = t[i];

            if (!frequency.has(char)) {
                return false;
            }

            frequency.set(
                char,
                (frequency.get(char) || 0) - 1
            );

            if (frequency.get(char) < 0) {
                return false;
            }
        }
        
        return true;
    }
}
