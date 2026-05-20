#!/usr/bin/env python
import os
import sys

def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
    if len(sys.argv) > 1 and sys.argv[1] == 'runserver':
        print("Zachary 的本地服务已启动，一切正常...")
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Ensure it's installed."
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()
