//! GX Cleaner: чистка кэша движка в профиле. Куки, пароли, история и закладки не
//! трогаются: удаляются только папки кэша. Занятые движком файлы пропускаются —
//! он держит их открытыми, и они уйдут при следующей чистке.

use std::{fs, path::Path};

use super::Paths;

/// Имена папок кэша (без учёта регистра) в дереве `webview` профиля.
const CACHE_DIRS: &[&str] = &[
    "cache",
    "code cache",
    "gpucache",
    "dawncache",
    "dawngraphitecache",
    "dawnwebgpucache",
    "grshadercache",
    "shadercache",
    "cachestorage",
];

/// Итог чистки: сколько байт и файлов удалось удалить.
#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
pub struct Cleaned {
    pub bytes: u64,
    pub files: usize,
}

pub fn sweep(paths: &Paths) -> Cleaned {
    let mut out = Cleaned::default();
    walk(&paths.root.join("webview"), &mut out, 0);
    out
}

/// Обход дерева профиля движка. Глубже почти не бывает; ссылки не раскрываем.
fn walk(dir: &Path, out: &mut Cleaned, depth: usize) {
    if depth > 8 {
        return;
    }
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let Ok(kind) = entry.file_type() else {
            continue;
        };
        if !kind.is_dir() || kind.is_symlink() {
            continue;
        }
        let path = entry.path();
        if is_cache(&path) {
            remove_cache(&path, out);
        } else {
            walk(&path, out, depth + 1);
        }
    }
}

fn is_cache(path: &Path) -> bool {
    path.file_name()
        .and_then(|n| n.to_str())
        .is_some_and(|n| CACHE_DIRS.iter().any(|c| n.eq_ignore_ascii_case(c)))
}

/// Удаляет файлы папки по одному: занятые остаются, удалённые считаем.
fn remove_cache(dir: &Path, out: &mut Cleaned) {
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let Ok(kind) = entry.file_type() else {
            continue;
        };
        let path = entry.path();
        if kind.is_dir() && !kind.is_symlink() {
            remove_cache(&path, out);
        } else {
            let size = entry.metadata().map(|m| m.len()).unwrap_or(0);
            if fs::remove_file(&path).is_ok() {
                out.bytes += size;
                out.files += 1;
            }
        }
    }
    let _ = fs::remove_dir(dir);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn removes_cache_and_keeps_data() {
        let Ok(dir) = tempfile::tempdir() else {
            return;
        };
        let paths = Paths {
            root: dir.path().to_path_buf(),
        };
        let cache = paths.root.join("webview/EBWebView/Default/Cache");
        let keep = paths.root.join("webview/EBWebView/Default/Cookies");
        let _ = fs::create_dir_all(&cache);
        let _ = fs::create_dir_all(&keep);
        let _ = fs::write(cache.join("data_0"), b"1234567890");
        let _ = fs::write(keep.join("Cookies"), b"keep");
        let got = sweep(&paths);
        assert_eq!(got.files, 1);
        assert_eq!(got.bytes, 10);
        assert!(!cache.exists());
        assert!(keep.join("Cookies").exists());
        // Повторная чистка ничего не находит.
        assert_eq!(sweep(&paths), Cleaned::default());
    }
}
