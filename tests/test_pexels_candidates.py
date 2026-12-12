import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "pexels_candidates.py"
spec = importlib.util.spec_from_file_location("pexels_candidates", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def photo(**overrides):
    return {"id": 42, "type": "photo", "title": "Earbuds", "license": "Pexels", "link": "https://www.pexels.com/photo/earbuds-42/", "image": {"medium": "https://images.pexels.com/photos/42/photo.jpg?w=750"}, "photographer": {"name": "A Photographer"}, **overrides}


class CandidateTests(unittest.TestCase):
    def test_normalizes_unreviewed_without_writing_catalogue(self):
        value = module.candidates({"results": [photo()]})[0]
        self.assertEqual(value["reviewStatus"], "unreviewed")
        self.assertEqual(value["imageCredit"]["photographer"], "A Photographer")
        self.assertIn("not the actual product", value["notice"])

    def test_rejects_untrusted_or_incomplete_records(self):
        self.assertEqual(module.candidates({"results": [photo(link="https://www.pexels.com.evil.example/photo/1"), photo(image={"medium": "https://images.pexels.com@evil.example/photos/1"}), photo(photographer=None), photo(type="video")]}), [])
        with self.assertRaises(ValueError):
            module.candidates({"error": "blocked"})

    def test_query_integration_with_stub_scraper(self):
        with tempfile.TemporaryDirectory() as directory:
            (Path(directory) / "config.py").write_text("MAX_RETRIES = 3\n")
            package = Path(directory) / "pexels"
            package.mkdir()
            (package / "__init__.py").write_text("")
            (package / "schemas.py").write_text("class PhotosSearchSchema:\n    def load(self, data): return data\n")
            payload = json.dumps({"results": [photo()]})
            (package / "api.py").write_text("import json, config\ndef photos_search(**kwargs):\n    assert config.MAX_RETRIES == 1\n    assert kwargs == {\"query\": \"earbuds\", \"page\": 1}\n    return json.loads(" + repr(payload) + ")\n")
            result = subprocess.run([sys.executable, str(SCRIPT), "--scraper-dir", directory, "--query", "earbuds"], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(len(json.loads(result.stdout)["candidates"]), 1)

    def test_cli_offline_and_bad_json(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "result.json"
            path.write_text(json.dumps({"results": [photo()]}))
            result = subprocess.run([sys.executable, str(SCRIPT), "--input", str(path)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(json.loads(result.stdout)["status"], "review_required")
            path.write_text("{")
            self.assertNotEqual(subprocess.run([sys.executable, str(SCRIPT), "--input", str(path)], capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
