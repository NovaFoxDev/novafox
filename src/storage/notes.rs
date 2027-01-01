//! Заметки GX-дока: один текст в профиле (`notes.json`), атомарно и только для владельца.

use super::{Paths, read_json, write_json};

const FILE: &str = "notes.json";
/// Столько же принимает IPC (`crate::ipc::MAX_NOTES`).
const MAX_BYTES: usize = crate::ipc::MAX_NOTES;

pub fn load(paths: &Paths) -> String {
    read_json::<String>(&paths.root.join(FILE))
        .filter(|t| t.len() <= MAX_BYTES)
        .unwrap_or_default()
}

pub fn save(paths: &Paths, text: &str) {
    if text.len() > MAX_BYTES {
        return;
    }
    if let Err(err) = write_json(&paths.root.join(FILE), &text) {
        eprintln!("заметки не сохранены: {err:#}");
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn roundtrip_and_limit() {
        let Ok(dir) = tempfile::tempdir() else {
            return;
        };
        let paths = Paths {
            root: dir.path().to_path_buf(),
        };
        assert_eq!(load(&paths), "");
        save(&paths, "купить хлеб\nпозвонить");
        assert_eq!(load(&paths), "купить хлеб\nпозвонить");
        // Сверх лимита не сохраняем: прежний текст остаётся.
        save(&paths, &"a".repeat(MAX_BYTES + 1));
        assert_eq!(load(&paths), "купить хлеб\nпозвонить");
    }
}
