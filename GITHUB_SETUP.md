# GitHub par repo push karne ke steps

Git init aur pehla commit ho chuka hai. Ab GitHub par repo bana kar code push karna hai.

## Step 1: GitHub CLI se login

Terminal me chalao:

```bash
gh auth login
```

- **GitHub.com** choose karo  
- **HTTPS** choose karo  
- **Login with a web browser** choose karo, aur jo code/URL mile use browser me daalo  

Login complete hone ke baad next step par aao.

---

## Step 2: GitHub par repo banao aur code push karo

Same terminal me (project folder `e:\TRANSFER` me) chalao:

```bash
cd e:\TRANSFER
gh repo create transfer --public --source=. --remote=origin --push
```

Ye command:
- GitHub par **transfer** naam ka **public** repo banayegi  
- Current folder ko us repo se link karegi  
- Saara code **push** kar degi  

---

## Agar repo naam change karna ho

- **Public repo:** `gh repo create YOUR-REPO-NAME --public --source=. --remote=origin --push`
- **Private repo:** `gh repo create YOUR-REPO-NAME --private --source=. --remote=origin --push`

---

## Manual option (bina GitHub CLI ke)

1. https://github.com/new par jao  
2. Repository name daalo (e.g. `transfer`)  
3. Create repository click karo (README mat add karna)  
4. Terminal me chalao:

```bash
cd e:\TRANSFER
git remote add origin https://github.com/YOUR_USERNAME/transfer.git
git branch -M main
git push -u origin main
```

`YOUR_USERNAME` ki jagah apna GitHub username likho.
