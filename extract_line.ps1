$reader = [System.IO.StreamReader]::new("C:\Users\dasan\.gemini\antigravity-ide\brain\0b3ec5ba-5794-4c27-90b6-2741200bac7f\.system_generated\logs\transcript_full.jsonl")
$i = 0
while (($line = $reader.ReadLine()) -ne $null) {
    if ($i -eq 318) {
        [System.IO.File]::WriteAllText("C:\Users\dasan\MOUAL FRONTEND\scratch_step319_full.txt", $line)
        break
    }
    $i++
}
$reader.Close()
Write-Host "Done. File size: $((Get-Item 'C:\Users\dasan\MOUAL FRONTEND\scratch_step319_full.txt').Length)"
