def fpb_interatif(a,b):
    while b != 0:
        a, b = b, a % b
    return a

def fpb_rekursif(a,b):
    if b == 0:
        return a
    else:
        return fpb_rekursif(b, a % b)

def kpk(a, b, fpb=fpb_interatif):
    return a // fpb(a, b) * b

if __name__ == "__main__":
    print(fpb_interatif(48,36), fpb_rekursif(48, 36), fpb_interatif(17,5))
    print(fpb_interatif(6, 8), kpk(6, 8))