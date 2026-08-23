#!/bin/bash
# Chay lai chinh cac script SQL trong backend/root/src/main/db (duoc mount vao
# /opt/oracle/scripts/db) theo dung thu tu phu thuoc, tren schema sample_user.
set -e

SCRIPTS_DIR="/opt/oracle/scripts/db"
CONNECT_STR="sample_user/sample_pass@//localhost:1521/XEPDB1"

run_sql() {
  echo ">>> Running ${1} ..."
  sqlplus -s "${CONNECT_STR}" <<SQL
WHENEVER SQLERROR EXIT SQL.SQLCODE
@${SCRIPTS_DIR}/${1}
EXIT
SQL
}

run_sql "table/M001_MESSAGE.sql"
run_sql "plsql/M001_SEQ.sql"
run_sql "const/M001_CONST.sql"
run_sql "plsql/M001_MESSAGE_PKG.sql"
run_sql "insert/M001_MESSAGE_DATA.sql"

echo ">>> M001 DB objects initialized successfully."
