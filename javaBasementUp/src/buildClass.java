import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class buildClass {
    public static void main(String[] args) {
        classBuilder();
    }

    //    classBuilder方法
    public static void classBuilder() {
        String className = "newStudent";
        String packageName = "tests.tests1.task2";
        String superClassName = "Student";

        StringBuilder classCode = new StringBuilder();
//        添加包名
        classCode.append("package ").append(packageName).append(";\n\n");
        // 添加类定义
        classCode.append("public class ").append(className).append(" extends ").append(superClassName).append(" {\n\n");
//添加各个类名
        String[] fieldNames = {"id", "name", "college", "major", "grade", "clazz", "age"};
//                添加各个类名的类型
        String[] fieldTypes = {"String", "String", "String", "String", "int", "String", "int"};
//        创建成员变量
        for (int i = 0; i < fieldNames.length; i++) {
            classCode.append("\tprivate ").append(fieldTypes[i]).append(" ").append(fieldNames[i]).append(";\n\n");
        }
//        创建无参构造方法
        classCode.append("\tpublic ").append(className).append("(){}\n\n");
//        添加带参数的构造方法
        StringBuilder constructor = new StringBuilder();
        for (int i = 0; i < fieldNames.length; i++) {
            constructor.append(fieldTypes[i]).append(" arg").append(i).append(",");
        }
        constructor.delete(constructor.length() - 2, constructor.length()); // 移除多余的逗号
//创建带参数的构造函数
        classCode.append("\tpublic ").append(className).append("(").append(constructor).append("){}\n\n");
//添加toString方法
        classCode.append("\tpublic ").append("String ").append("toString").append("(").append("){}\n\n");
//        添加getter和setter方法
        for (int i = 0; i < fieldNames.length; i++) {
            String capitalizedFieldName = fieldNames[i].substring(0, 1).toUpperCase() + fieldNames[i].substring(1);
            classCode.append("\tpublic ").append(fieldTypes[i]).append(" get").append(capitalizedFieldName).append("() {}\n\n");
            classCode.append("\tpublic void set").append(capitalizedFieldName).append("(").append(fieldTypes[i]).append(" arg0) {}\n\n");
        }
        classCode.append("}");


        // 将生成的代码写入文件
        try (BufferedWriter writer = new BufferedWriter(new FileWriter("NewStudent.java"))) {
            writer.write(classCode.toString());
            System.out.println("生成成功！");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
