from adder_subtracter import addbinary, subbinary, nbitpad

a = input("Enter first number: ")
b = input("Enter second number: ")
    
def ASR(A,Q):
    B = A[0]
    R = A[-1]
    R1 = Q[-1]
    for i in range(len(A)-1):
        B += A[i]
        R += Q[i]
    return B,R,R1

def boothmul(M,Q):
    bits = 4
    A = bits * '0'
    Q1 = '0'
    Q = nbitpad(Q,bits)
    
    for i in range(bits):
        if Q[-1] == '1' and Q1 == '0':
            A = subbinary(A,M)
        elif Q[-1] == '0' and Q1 == '1':
            A = addbinary(A,M)
        if len(A)>bits:
            A = A[1:]
        print(f"\nStep {i+1}:                      A    Q  Q-1")
        print(f"After addition/subtraction: {A} {Q} {Q1}")
        A,Q,Q1 = ASR(A,Q)
        print(f"After ASR:                  {A} {Q} {Q1}")
    return A+Q

result = boothmul(a,b)
print(f"\nThe multiplication of {a} and {b} is: {result}")