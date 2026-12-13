class Solution {
public:
    bool isPalindrome(int n) {
        if (n < 0) return false;
        
        int a = n;
        long long rev = 0; // Use long long to prevent integer overflow
        
        while (n > 0) {
            int last_digit = n % 10;
            rev = (rev * 10) + last_digit;
            n = n / 10;
        }
        
        return rev == a;
    }
};
