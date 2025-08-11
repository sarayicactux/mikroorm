import { Migration } from '@mikro-orm/migrations';

export class Migration20250811084829 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "roles" ("id" serial primary key, "name" varchar(255) not null, "is_active" boolean not null default true, "description" text null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null);`);

    this.addSql(`create table "permissions" ("id" serial primary key, "role_id" int not null, "operation_id" varchar(255) not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null);`);
    this.addSql(`alter table "permissions" add constraint "permissions_role_id_operation_id_unique" unique ("role_id", "operation_id");`);

    this.addSql(`create table "users" ("id" serial primary key, "username" varchar(255) not null, "password" varchar(255) null, "first_name" varchar(255) null, "last_name" varchar(255) null, "email" varchar(255) not null, "mobile" varchar(11) not null, "is_active" boolean not null default true, "role_id" int not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null);`);
    this.addSql(`alter table "users" add constraint "users_username_unique" unique ("username");`);
    this.addSql(`alter table "users" add constraint "users_email_unique" unique ("email");`);
    this.addSql(`alter table "users" add constraint "users_mobile_unique" unique ("mobile");`);

    this.addSql(`alter table "permissions" add constraint "permissions_role_id_foreign" foreign key ("role_id") references "roles" ("id") on update cascade;`);

    this.addSql(`alter table "users" add constraint "users_role_id_foreign" foreign key ("role_id") references "roles" ("id") on update cascade;`);
  }

}
