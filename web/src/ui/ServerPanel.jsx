import { Button, Dropdown, Input, Label } from '@heroui/react';
import { ScrollArea } from './components/scroll-area.jsx';
import { Panel } from './Panel.jsx';

export function ServerPanel({ samples, sample, onSample, address, onAddress, tools, onLoad }) {
  return (
    <Panel id="server" step="1" title="MCP server">
      <span className="text-sm text-muted">Sample set</span>
      <Dropdown>
        <Button variant="secondary" className="w-44 justify-between self-start">
          {samples[sample].label} <span aria-hidden="true">▾</span>
        </Button>
        <Dropdown.Popover className="!w-44 !min-w-44">
          <Dropdown.Menu onAction={(key) => onSample(String(key))}>
            {Object.entries(samples).map(([key, { label }]) => (
              <Dropdown.Item key={key} id={key} textValue={label}>
                <Label>{label}</Label>
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
      <span className="text-sm text-muted">Server address</span>
      <div className="flex items-center gap-2">
        <Input aria-label="Server address" type="url" className="compact w-64 min-w-0" value={address}
          onChange={(event) => onAddress(event.target.value)} />
        <Button className="shrink-0" onPress={onLoad}>Load tools</Button>
      </div>
      {tools.length > 0 && (
        <>
          <h3 className="mt-1 text-sm font-semibold">Tools</h3>
          <ScrollArea viewportClassName="max-h-64">
            <ul className="pr-3 text-sm text-muted">
              {tools.map((tool) => (
                <li key={tool.name} className="border-t border-border py-2">
                  <span className="text-foreground">{tool.name}</span>: {tool.description}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </>
      )}
    </Panel>
  );
}
