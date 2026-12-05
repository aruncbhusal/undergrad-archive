from adder_subtracter import addbinary, subbinary

a = input("Enter the dividend: ")
b = input("Enter the divisor: ")

def leftshift(A, Q, q0):
    A_ = A[1:] + Q[0]
    Q_ = Q[1:] + q0
    q0_ = "0"
    return A_, Q_, q0_

def non_resdiv(Q, M):
    n = len(Q)
    A = "0"*(n)
    q0 = "0"
    for _ in range(n):
        A, Q, q0 = leftshift(A, Q, q0)
        print(f"Shift: {_ +1}:\nA: {A}, Q: {Q}")
        if A[0] == "0":
            A = subbinary(A, M)
            print(f"Subtract: {_ +1}:\nA: {A}, Q: {Q}")
            q0 = "0"
            print(f"Set q0 = 0: {_ +1}:\nA: {A}, Q: {Q}")

        else:
            A = addbinary(A, M)
            print(f"Add: {_ +1}:\nA: {A}, Q: {Q}")
            q0 = "1"
            print(f"Set q0 = 1: {_ +1}:\nA: {A}, Q: {Q}")
        if len(A)>n:
            A = A[1:]
    if A[0] == "1":
        A = addbinary(A,M)
        if len(A)>n:
            A = A[1:]
        
    print(f"Finally, the values of:\nA: {A}, Q: {Q}, q0: {q0}\n"
          f"The quotient: {Q} , the remainder: {A}")
    
non_resdiv(a, b)