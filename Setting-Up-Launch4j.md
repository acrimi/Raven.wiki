# Setting Up Launch4j

Creating executables for your game can be accomplished via the [Launch4j library](http://launch4j.sourceforge.net/) and its accompanying [gradle plugin](https://github.com/TheBoegl/gradle-launch4j).

To add Launch4j to your project, first add the gradle plugin to your project level dependencies (top-level build.gradle file):
```
buildscript {
    dependencies {
        classpath 'edu.sc.seis.gradle:launch4j:2.5.0'
    }
}
```

Then apply the plugin in the gradle file for the pc module of your project:
```
apply plugin: 'edu.sc.seis.launch4j'
```

Full configuration options are detailed on the gradle plugin's [readme](https://github.com/TheBoegl/gradle-launch4j), but it's a good idea to include the following at a minimum:
```
def name = "My Game"
def versionName = "1.0"
launch4j {
    mainClassName = application.mainClassName
    outfile = "${name}.exe"
    fileDescription = name
    productName = name
    version = versionName
}
```