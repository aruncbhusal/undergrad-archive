# a="101"
# b="1010"

def AND(bit1,bit2):
    return "0"  if(bit1=="0" or bit2=="0") else "1"
    
def XOR(bit1,bit2):
    return "0" if(bit1==bit2) else "1"

def NOT(bit):
    return "0" if bit=="1" else "1"

def OR(bit1, bit2):
    return "1" if (bit1=="1" or bit2=="1") else "0"

def pad(a,b):
    if len(a)>len(b):
        b="0"*(len(a)-len(b))+b
    else:
        a="0"*(len(b)-len(a))+a
    return a,b

def reverse(a):
    a=a[::-1]
    return a

def complement(a):
    result=""
    for i in range(0,len(a)):
        result=result+NOT(a[i])
    return result

def lshift(a):
    return (a+'0')

def nbitpad(a,n):
    if n > len(a):
        a = "0" * (n - len(a)) + a
    return a

def fulladder(num1,num2,carry):
    summ=XOR(carry,XOR(num1,num2))
    carry="1" if (AND(num1,num2)=="1" or AND(XOR(num1,num2),carry)=="1") else "0"
    return summ,carry

def addbinary(a,b):
    a,b=pad(a,b)
    summ=""
    carry="0"
    onebitsum=""
    a=reverse(a)
    b=reverse(b)
    
    while(len(a)>0 and len(b)>0):
        num1=a[0]
        num2=b[0]
        onebitsum,carry=fulladder(num1,num2,carry)
        summ=onebitsum+summ
        a=a[1:]
        b=b[1:]
    return carry+summ if carry=="1" else summ

def twoscomplement(a):
    a="0"+a
    a=complement(a)
    b="1"
    result=addbinary(a,b)
    return result

def subbinary(a,b):
    a,b=pad(a,b)
    b=twoscomplement(b)
    result=addbinary(a,b)
    return result[1:]
    
# def bintodec(a):
#     result=0
#     for i in range(0,len(a)):
#         result=result<<1
#         result=result+1 if a[i]=="1" else result
#     return result
        

a= input("Enter the first number: ")
b= input("Enter the second number: ")

print(f'The numbers are: {a} \t {b}')
addn=""
subb=""

addn=addbinary(a,b)
subb=subbinary(a,b)

print(f'The addition is: {addn}')
print(f'The subtraction is: {subb}')