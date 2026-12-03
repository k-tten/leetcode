function strStr(haystack: string, needle: string): number {
    return haystack.indexOf(needle)
}

// naive
function strStr(haystack: string, needle: string): number {
    if (needle.length === 0) return 0;
    
    out: for (let i = 0; i < haystack.length - needle.length + 1; i++) {
        for (let c = 0; c < needle.length; c++)
            if (needle[c] !== haystack[i + c]) continue out;
        return i;
    }

    return -1;
}

// kmp
function buildLPS(needle: string): number[] {
    const lps = new Array(needle.length).fill(0);

    let len = 0;
    let i = 1;

    while (i < needle.length) {
        if (needle[i] === needle[len]) {
            lps[i] = ++len;
            i++;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i] = 0;
            i++;
        }
    }

    return lps;
}

function strStr(haystack: string, needle: string): number {
    if (needle.length === 0) return 0;

    const lps = buildLPS(needle);

    let i = 0; // haystack index
    let j = 0; // needle index

    while (i < haystack.length) {
        if (haystack[i] === needle[j]) {
            i++;
            j++;

            if (j === needle.length)
                return i - j;
        } else if (j > 0) {
            j = lps[j - 1];
        } else {
            i++;
        }
    }

    return -1;
}
