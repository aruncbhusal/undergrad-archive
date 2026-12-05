from adder_subtracter import addbinary, subbinary, nbitpad

# a = "1011"
# b = "10"


def leftshift(A, Q, q0):
    A_ = A[1:] + Q[0]
    Q_ = Q[1:] + q0
    q0_ = "0"
    return A_, Q_, q0_
    

def resdiv(Q, M):
    n = len(Q)
    A = "0"*(n)
    q0 = "0"
    for _ in range(n):
        A, Q, q0 = leftshift(A, Q, q0)
        A = subbinary(A,M)
        if len(A)>(n):
            A = A[1:]
        if A[0] == "1":
            q0 = "0"
            A = addbinary(A,M)
        else:
            q0 = "1"
        if len(A)>(n):
            A = A[1:]
    
    print(f"Finally, the values of:\nA: {A}, Q: {Q}, q0: {q0}\n"
          f"The quotient: {Q}{q0} , the remainder: {A}")
    

        
a = input("Enter the dividend: ")
b = input("Enter the divisor: ")

resdiv(a,b)