#!/bin/bash
set -e

echo "Waiting for master to be ready..."
until mysql -h db-master -u root -p"$MYSQL_ROOT_PASSWORD" -e "SELECT 1;" &>/dev/null; do
  sleep 2
done

echo "Configuring replication on replica..."
mysql -u root -p"$MYSQL_ROOT_PASSWORD" <<EOF
CHANGE REPLICATION SOURCE TO
  SOURCE_HOST='db-master',
  SOURCE_USER='replicator',
  SOURCE_PASSWORD='repl_password',
  SOURCE_SSL=0,
  GET_SOURCE_PUBLIC_KEY=1;
START REPLICA;
EOF
echo "Replication started successfully!"
