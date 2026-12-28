# Java 逻辑练习

先读每道题的 `main` 方法，写下你预计看到的输出。每个目录都有独立的 `Main.java`，请一次只导入一个。Checker 负责检查和编译，要看输出，请用 IDE 运行，或在本目录用 JDK 17 执行下面的命令。

```sh
java first_match/Main.java
java average/Main.java
java word_counts/Main.java
java filter_copy/Main.java
```

## 1. [查找第一个匹配项](first_match/Main.java)

同一个分数出现两次，循环在哪次比较后结束？试着从末尾向前找，让第一行输出变成 `2`。空数组和未找到的情况仍应返回 `-1`。

<details><summary>原程序输出</summary>

```text
0
3
-1
-1
```
</details>

## 2. [计算平均值](average/Main.java)

先去掉除法前的 `(double)`，再单独把 `long total` 改为 `int total`，分别运行。观察哪个例子丢失了小数，哪个例子在做除法之前就溢出了。第二行的 `1.5E9` 表示 15 亿。

<details><summary>原程序输出</summary>

```text
77.5
1.5E9
At least one score is required
```
</details>

## 3. [统计单词](word_counts/Main.java)

找出被合并计数的单词。输入已拆成单词，程序只负责去掉两端空格、统一大小写和计数。试着追加 `"KIWI"`，检查顺序和次数。

<details><summary>原程序输出</summary>

```text
{pear=2, apple=2, kiwi=1}
{}
```
</details>

## 4. [筛选分数](filter_copy/Main.java)

及格线上的分数也要保留。把 `>=` 换成 `>`，看看哪些分数消失了。最后一行打印原列表，用它检查筛选过程是否改变了输入。

<details><summary>原程序输出</summary>

```text
[50, 92, 50]
[]
[49, 50, 92, 50]
```
</details>
