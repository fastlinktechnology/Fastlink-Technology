# Serves the "public" folder on this computer only. Nothing to install.
param([int]$Port = 8080)

$root = (Join-Path $PSScriptRoot 'public')
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
  '.js' = 'text/javascript; charset=utf-8'; '.svg' = 'image/svg+xml'
  '.webp' = 'image/webp'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'
  '.ico' = 'image/x-icon'; '.woff2' = 'font/woff2'
  '.webmanifest' = 'application/manifest+json'
  '.txt' = 'text/plain; charset=utf-8'; '.xml' = 'application/xml'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Website running at http://localhost:$Port/  (close this window to stop)"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
      $urlPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
      $file = [IO.Path]::GetFullPath((Join-Path $root $urlPath.TrimStart('/')))
      $inside = ($file + '\').StartsWith($root + '\', [StringComparison]::OrdinalIgnoreCase)

      if ($inside -and [IO.Directory]::Exists($file)) {
        if (-not $urlPath.EndsWith('/')) {
          $res.Redirect($ctx.Request.Url.AbsolutePath + '/' + $ctx.Request.Url.Query)
          continue
        }
        $file = Join-Path $file 'index.html'
      }
      if (-not $inside -or -not [IO.File]::Exists($file)) {
        $res.StatusCode = 404
        $file = Join-Path $root '404.html'
      }

      $bytes = [IO.File]::ReadAllBytes($file)
      $type = $types[[IO.Path]::GetExtension($file).ToLower()]
      if (-not $type) { $type = 'application/octet-stream' }
      $res.ContentType = $type
      $res.Headers.Add('Cache-Control', 'no-store')
      $res.ContentLength64 = $bytes.Length
      if ($ctx.Request.HttpMethod -ne 'HEAD') {
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      }
    } catch {
      Write-Host "Request failed: $_"
    } finally {
      try { $res.Close() } catch {}
    }
  }
} finally {
  $listener.Close()
}
