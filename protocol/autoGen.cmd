@echo off
setlocal
chcp 65001>nul

rem ==========================================================================
rem  Cocos Creator 端协议生成脚本（严格统一规范版）
rem  修复历史问题：
rem   1) 用 call 包裹 node 命令 —— 解决"第二条命令(pbts)不被执行，必须
rem      复制粘贴到 DOS 命令行手动"的批处理老 bug
rem   2) 移除 --keep-case —— 生成驼峰字段(chainId/fromAddress)，与 proto
rem      Java 内部类、Handler 代码风格保持一致
rem   3) 强制 --dependency 指向 ../../../comm/script/protobufjs/minimal
rem      （按每个目标目录计算相对路径），禁止 require("protobufjs/minimal")
rem      裸模块名（project_memory 硬约束）
rem   4) 直接输出到 assets 对应目录，再复制一份到 out\ 备份，避免"生成完
rem      再手动复制到 assets 目录"容易漏 d.ts 的老流程
rem  前置要求：set NODE_HOME=xxx  且 %NODE_HOME%\node_modules\protobufjs 已安装
rem ==========================================================================

if not defined NODE_HOME (
    echo [ERROR] 环境变量 NODE_HOME 未设置。请先 set NODE_HOME=node 安装目录（其下要有 node_modules\protobufjs）
    exit /b 1
)

rd /s /q .\out 2>nul
md .\out

rem # ----- 工具脚本路径（NODE_HOME 含空格时必须成对加引号）-----
set "_pbjsCmd=%NODE_HOME%\node_modules\protobufjs\bin\pbjs"
set "_pbtsCmd=%NODE_HOME%\node_modules\protobufjs\bin\pbts"

rem # ----- 协议输出根目录（cocos-mahjong\assets）-----
set "ASSETS=%~dp0..\assets"
if not exist "%ASSETS%" (
    echo [ERROR] ASSETS 目录不存在: %ASSETS%
    exit /b 1
)

echo ==============================
echo  [1/9] commProtocol
echo ==============================
set "DST=%ASSETS%\comm\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root comm ^
    --dependency ../protobufjs/minimal ^
    -o "%DST%\mod_commProtocol.js" .\commProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_commProtocol.d.ts" "%DST%\mod_commProtocol.js"
copy /y "%DST%\mod_commProtocol.*" .\out\ >nul
echo        -^> OK mod_commProtocol.js + d.ts

echo ==============================
echo  [2/9] passportServerProtocol
echo ==============================
set "DST=%ASSETS%\userlogin\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root passportServer ^
    --dependency ../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_passportServerProtocol.js" .\passportServerProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_passportServerProtocol.d.ts" "%DST%\mod_passportServerProtocol.js"
copy /y "%DST%\mod_passportServerProtocol.*" .\out\ >nul
echo        -^> OK mod_passportServerProtocol.js + d.ts

echo ==============================
echo  [3/9] hallServerProtocol
echo ==============================
set "DST=%ASSETS%\hall\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root hallServer ^
    --dependency ../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_hallServerProtocol.js" .\hallServerProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_hallServerProtocol.d.ts" "%DST%\mod_hallServerProtocol.js"
copy /y "%DST%\mod_hallServerProtocol.*" .\out\ >nul
echo        -^> OK mod_hallServerProtocol.js + d.ts

echo ==============================
echo  [4/9] MJ_weihai_Protocol
echo ==============================
set "DST=%ASSETS%\game\MJ_weihai_\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root MJ_weihai_ ^
    --dependency ../../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_MJ_weihai_Protocol.js" .\MJ_weihai_Protocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_MJ_weihai_Protocol.d.ts" "%DST%\mod_MJ_weihai_Protocol.js"
copy /y "%DST%\mod_MJ_weihai_Protocol.*" .\out\ >nul
echo        -^> OK mod_MJ_weihai_Protocol.js + d.ts

echo ==============================
echo  [5/9] MJ_guangdong_Protocol
echo ==============================
set "DST=%ASSETS%\game\MJ_guangdong_\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root MJ_guangdong_ ^
    --dependency ../../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_MJ_guangdong_Protocol.js" .\MJ_guangdong_Protocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_MJ_guangdong_Protocol.d.ts" "%DST%\mod_MJ_guangdong_Protocol.js"
copy /y "%DST%\mod_MJ_guangdong_Protocol.*" .\out\ >nul
echo        -^> OK mod_MJ_guangdong_Protocol.js + d.ts

echo ==============================
echo  [6/9] MJ_sichuan_Protocol
echo ==============================
set "DST=%ASSETS%\game\MJ_sichuan_\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root MJ_sichuan_ ^
    --dependency ../../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_MJ_sichuan_Protocol.js" .\MJ_sichuan_Protocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_MJ_sichuan_Protocol.d.ts" "%DST%\mod_MJ_sichuan_Protocol.js"
copy /y "%DST%\mod_MJ_sichuan_Protocol.*" .\out\ >nul
echo        -^> OK mod_MJ_sichuan_Protocol.js + d.ts

echo ==============================
echo  [7/9] clubServerProtocol
echo ==============================
set "DST=%ASSETS%\club\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root clubServer ^
    --dependency ../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_clubServerProtocol.js" .\clubServerProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_clubServerProtocol.d.ts" "%DST%\mod_clubServerProtocol.js"
copy /y "%DST%\mod_clubServerProtocol.*" .\out\ >nul
echo        -^> OK mod_clubServerProtocol.js + d.ts

echo ==============================
echo  [8/9] chatServerProtocol
echo ==============================
set "DST=%ASSETS%\game\MJ_weihai_\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root chatServer ^
    --dependency ../../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_chatServerProtocol.js" .\chatServerProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_chatServerProtocol.d.ts" "%DST%\mod_chatServerProtocol.js"
copy /y "%DST%\mod_chatServerProtocol.*" .\out\ >nul
echo        -^> OK mod_chatServerProtocol.js + d.ts

echo ==============================
echo  [9/9] recordServerProtocol
echo ==============================
set "DST=%ASSETS%\record\script\msg"
md "%DST%" 2>nul
call node "%_pbjsCmd%" -t static-module -w commonjs --es6 --root recordServer ^
    --dependency ../../../comm/script/protobufjs/minimal ^
    -o "%DST%\mod_recordServerProtocol.js" .\recordServerProtocol.proto
call node "%_pbtsCmd%" -o "%DST%\mod_recordServerProtocol.d.ts" "%DST%\mod_recordServerProtocol.js"
copy /y "%DST%\mod_recordServerProtocol.*" .\out\ >nul
echo        -^> OK mod_recordServerProtocol.js + d.ts

echo.
echo ============================================================
echo  全部生成完成！
echo    运行时文件： %ASSETS% 下各模块 script\msg\
echo    备份(供Java对照)：protocol\out\
echo  9 份 .js + 9 份 .d.ts 已同步，不会再漏 d.ts 类型声明！
echo ============================================================
endlocal
